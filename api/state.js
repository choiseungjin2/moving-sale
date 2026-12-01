// /api/state — real-time shared state for the moving sale.
//
// Storage: Upstash Redis (free plan) installed through the Vercel Marketplace.
// Vercel injects KV_REST_API_URL / KV_REST_API_TOKEN (Upstash's own names
// UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN also work), so this file
// only needs `fetch` — no npm dependency.
//
//   GET  /api/state                 public status: 판매중 / 예약중 / 판매완료 + 대기 인원
//   GET  /api/state  (X-Admin-Pin)  adds reservation & waitlist contacts + bulk requests
//   POST /api/state { action, ... } reserve / waitlist / bulk_request / admin actions
//
// Contacts are never returned to a plain visitor.

const STATE_KEY = process.env.STATE_REDIS_KEY || 'moving-sale:state:v2'
const LOCK_KEY = `${STATE_KEY}:lock`
const LOCK_TTL_MS = 5000
const MAX_WAITLIST = 50
const MAX_BULK = 300

const BULK_TYPES = ['household', 'with_car']
const ITEM_ID = /^[A-Za-z0-9_]{3,32}$/

// Server-side admin PIN. The browser never receives this value: the client
// only sends what the owner types and lets /api/state decide. Set ADMIN_PIN in
// Vercel to override without a code change.
const DEFAULT_ADMIN_PIN = '1680'

/* ------------------------------------------------------------------ redis */

function redisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
  return url && token ? { url: String(url).replace(/\/+$/, ''), token: String(token) } : null
}

const configured = () => Boolean(redisConfig())

async function redis(command) {
  const cfg = redisConfig()
  if (!cfg) throw Object.assign(new Error('storage_not_configured'), { status: 503 })
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
    cache: 'no-store',
  })
  const json = await res.json().catch(() => null)
  if (!res.ok) {
    const detail = json && (json.error || json.message)
    throw Object.assign(new Error(detail || `redis_http_${res.status}`), { status: 502 })
  }
  if (json && json.error) throw Object.assign(new Error(json.error), { status: 502 })
  return json ? json.result : null
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Short-lived lock so two visitors can't reserve the same item at once. */
async function withLock(fn) {
  const nonce = `lock_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const got = await redis(['SET', LOCK_KEY, nonce, 'NX', 'PX', String(LOCK_TTL_MS)])
    if (got === 'OK') {
      try {
        return await fn()
      } finally {
        await redis(['DEL', LOCK_KEY]).catch(() => {})
      }
    }
    await sleep(60 + attempt * 45)
  }
  throw Object.assign(new Error('다른 분이 먼저 신청 중이에요. 잠시 후 다시 시도해 주세요.'), { status: 503 })
}

/* ------------------------------------------------------------------ state */

const emptyState = () => ({ updatedAt: null, items: {}, bulkRequests: [] })

function normalizeItemEntry(entry) {
  if (!entry || typeof entry !== 'object') return null
  const status = ['available', 'reserved', 'sold'].includes(entry.status) ? entry.status : 'available'
  const reservation = entry.reservation && typeof entry.reservation === 'object'
    ? {
        name: String(entry.reservation.name || ''),
        contact: String(entry.reservation.contact || ''),
        note: String(entry.reservation.note || ''),
        createdAt: entry.reservation.createdAt || null,
        promotedAt: entry.reservation.promotedAt || null,
      }
    : null
  const waitlist = Array.isArray(entry.waitlist)
    ? entry.waitlist
        .filter((row) => row && typeof row === 'object')
        .map((row) => ({
          name: String(row.name || ''),
          contact: String(row.contact || ''),
          note: String(row.note || ''),
          createdAt: row.createdAt || null,
        }))
    : []
  return { status, reservation: status === 'available' && !reservation ? null : reservation, waitlist }
}

function normalizeState(raw) {
  let parsed = raw
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw)
    } catch {
      return emptyState()
    }
  }
  if (!parsed || typeof parsed !== 'object') return emptyState()

  const items = {}
  const source = parsed.items && typeof parsed.items === 'object' ? parsed.items : {}
  Object.entries(source).forEach(([id, entry]) => {
    const clean = normalizeItemEntry(entry)
    if (!clean) return
    if (clean.status === 'available' && !clean.reservation && clean.waitlist.length === 0) return
    items[id] = clean
  })

  const bulkRequests = Array.isArray(parsed.bulkRequests)
    ? parsed.bulkRequests
        .filter((row) => row && typeof row === 'object' && BULK_TYPES.includes(row.type))
        .map((row) => ({
          id: String(row.id || `bulk_${Math.random().toString(36).slice(2, 10)}`),
          type: row.type,
          name: String(row.name || ''),
          contact: String(row.contact || ''),
          note: String(row.note || ''),
          createdAt: row.createdAt || null,
          status: row.status === 'done' ? 'done' : 'new',
        }))
    : []

  return { updatedAt: parsed.updatedAt || null, items, bulkRequests }
}

async function loadState() {
  const raw = await redis(['GET', STATE_KEY])
  return normalizeState(raw)
}

async function saveState(state) {
  state.updatedAt = new Date().toISOString()
  await redis(['SET', STATE_KEY, JSON.stringify(state)])
}

/* ------------------------------------------------------------------- views */

function bulkCountsOf(bulkRequests) {
  const counts = { household: 0, with_car: 0 }
  bulkRequests.forEach((row) => {
    if (counts[row.type] !== undefined) counts[row.type] += 1
  })
  return counts
}

/** What any visitor may see: status and 대기 인원, never names or contacts. */
function publicView(state) {
  const items = {}
  Object.entries(state.items).forEach(([id, entry]) => {
    items[id] = {
      status: entry.status,
      waitlistCount: entry.waitlist.length,
      reservedAt: entry.reservation?.createdAt || null,
    }
  })
  return {
    ok: true,
    configured: true,
    updatedAt: state.updatedAt,
    items,
    bulkCounts: bulkCountsOf(state.bulkRequests),
    bulkRequestCount: state.bulkRequests.filter((row) => row.status !== 'done').length,
  }
}

/** Everything, contacts included — only after the admin PIN checked out. */
function adminView(state) {
  return {
    ...publicView(state),
    admin: true,
    items: state.items,
    bulkRequests: state.bulkRequests,
  }
}

/* ------------------------------------------------------------- validation */

function cleanText(value, max) {
  return String(value ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ')
    .replace(/[ \t\r\n]+/g, ' ')
    .trim()
    .slice(0, max)
}

function readPerson(body, res) {
  const name = cleanText(body.name, 40)
  const contact = cleanText(body.contact, 80)
  const note = cleanText(body.note, 300)
  if (!name) {
    send(res, 400, { ok: false, error: 'name_required', message: '이름(닉네임)을 입력해 주세요.' })
    return null
  }
  if (contact.length < 2) {
    send(res, 400, { ok: false, error: 'contact_required', message: '연락처(오픈카톡 ID 또는 전화번호)를 입력해 주세요.' })
    return null
  }
  return { name, contact, note }
}

function readItemId(body, res) {
  const itemId = cleanText(body.itemId, 32)
  if (!ITEM_ID.test(itemId)) {
    send(res, 400, { ok: false, error: 'item_required', message: '품목 번호가 올바르지 않습니다.' })
    return null
  }
  return itemId
}

/* ------------------------------------------------------------------ helpers */

function send(res, status, payload) {
  res.status(status).json(payload)
}

function readBody(req) {
  const body = req.body
  if (!body) return {}
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch {
      return {}
    }
  }
  if (Buffer.isBuffer(body)) {
    try {
      return JSON.parse(body.toString('utf8'))
    } catch {
      return {}
    }
  }
  return body
}

function adminPinOf(req, body) {
  const header = req.headers?.['x-admin-pin']
  return cleanText(body?.adminPin || header, 16)
}

const MAX_PIN_FAILURES = 15

const pinFailKey = (ip) => `moving-sale:pinfail:${ip}`

const clientIp = (req) =>
  String(req.headers?.['x-forwarded-for'] || req.headers?.['x-real-ip'] || 'unknown')
    .split(',')[0]
    .trim() || 'unknown'

function isAdmin(req, body) {
  const expected = String(process.env.ADMIN_PIN || DEFAULT_ADMIN_PIN)
  const given = adminPinOf(req, body)
  if (!given || given.length !== expected.length) return false
  let diff = 0
  for (let i = 0; i < expected.length; i += 1) diff |= expected.charCodeAt(i) ^ given.charCodeAt(i)
  return diff === 0
}

const promoteEntry = (entry) => {
  const waitlist = [...entry.waitlist]
  const next = waitlist.shift() || null
  const now = new Date().toISOString()
  return {
    status: next ? 'reserved' : 'available',
    reservation: next ? { ...next, createdAt: next.createdAt || now, promotedAt: now } : null,
    waitlist,
  }
}

/**
 * Admin PIN check with a per-IP throttle: the PIN is only 4 digits, and what it
 * protects is other people's names and phone numbers.
 */
async function adminAuth(req, body) {
  const ip = clientIp(req)
  const failures = Number(await redis(['GET', pinFailKey(ip)])) || 0
  if (failures >= MAX_PIN_FAILURES) return { ok: false, throttled: true }
  if (isAdmin(req, body)) return { ok: true, throttled: false }
  if (adminPinOf(req, body)) {
    const next = await redis(['INCR', pinFailKey(ip)])
    if (Number(next) === 1) await redis(['EXPIRE', pinFailKey(ip), String(15 * 60)])
  }
  return { ok: false, throttled: false }
}

/* -------------------------------------------------------------------- main */

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0')

  if (!configured()) {
    if (req.method === 'GET') {
      return send(res, 200, {
        ok: false,
        configured: false,
        items: {},
        bulkCounts: { household: 0, with_car: 0 },
        bulkRequestCount: 0,
      })
    }
    return send(res, 503, { ok: false, configured: false, error: 'storage_not_configured' })
  }

  try {
    if (req.method === 'GET') {
      const wantsAdmin = Boolean(adminPinOf(req, null))
      const auth = wantsAdmin ? await adminAuth(req, null) : { ok: false, throttled: false }
      if (auth.throttled) {
        return send(res, 429, {
          ok: false,
          error: 'pin_locked',
          message: 'PIN 입력 시도가 너무 많아요. 15분 뒤에 다시 시도해 주세요.',
        })
      }
      const state = await loadState()
      return send(res, 200, auth.ok ? adminView(state) : publicView(state))
    }

    if (req.method === 'POST') return await handlePost(req, res)

    res.setHeader('Allow', 'GET, POST')
    return send(res, 405, { ok: false, error: 'method_not_allowed' })
  } catch (error) {
    const status = Number(error?.status) || 500
    return send(res, status, {
      ok: false,
      error: 'server_error',
      message: status === 500 ? '서버 오류가 났어요. 잠시 후 다시 시도해 주세요.' : error.message,
    })
  }
}

async function handlePost(req, res) {
  const body = readBody(req)
  const action = cleanText(body.action, 40)

  switch (action) {
    /* ---------------------------------------------------------- visitors */
    case 'reserve': {
      const itemId = readItemId(body, res)
      if (!itemId) return undefined
      const person = readPerson(body, res)
      if (!person) return undefined

      const outcome = await withLock(async () => {
        const state = await loadState()
        const entry = state.items[itemId] || { status: 'available', reservation: null, waitlist: [] }
        if (entry.status === 'sold') return { code: 409, payload: { ok: false, error: 'sold' }, state }
        if (entry.status === 'reserved' && entry.reservation) {
          return {
            code: 409,
            payload: { ok: false, error: 'already_reserved', waitlistCount: entry.waitlist.length },
            state,
          }
        }
        state.items[itemId] = {
          status: 'reserved',
          reservation: { ...person, createdAt: new Date().toISOString() },
          waitlist: entry.waitlist || [],
        }
        await saveState(state)
        return { code: 200, payload: null, state }
      })

      if (outcome.payload) return send(res, outcome.code, outcome.payload)
      return send(res, 200, { ...publicView(outcome.state), reserved: true })
    }

    case 'waitlist': {
      const itemId = readItemId(body, res)
      if (!itemId) return undefined
      const person = readPerson(body, res)
      if (!person) return undefined

      const outcome = await withLock(async () => {
        const state = await loadState()
        const entry = state.items[itemId]
        if (!entry || entry.status !== 'reserved') {
          return {
            code: 409,
            payload: { ok: false, error: entry?.status === 'sold' ? 'sold' : 'not_reserved' },
            state,
          }
        }
        if (entry.waitlist.length >= MAX_WAITLIST) {
          return { code: 429, payload: { ok: false, error: 'waitlist_full' }, state }
        }
        entry.waitlist.push({ ...person, createdAt: new Date().toISOString() })
        await saveState(state)
        return { code: 200, payload: null, state }
      })

      if (outcome.payload) return send(res, outcome.code, outcome.payload)
      return send(res, 200, {
        ...publicView(outcome.state),
        joined: true,
        waitlistCount: outcome.state.items[itemId].waitlist.length,
      })
    }

    case 'bulk_request': {
      const type = cleanText(body.bundleType, 20)
      if (!BULK_TYPES.includes(type)) {
        return send(res, 400, { ok: false, error: 'type_required', message: '일괄 양도 종류를 선택해 주세요.' })
      }
      const person = readPerson(body, res)
      if (!person) return undefined

      const outcome = await withLock(async () => {
        const state = await loadState()
        if (state.bulkRequests.filter((row) => row.status !== 'done').length >= MAX_BULK) {
          return { code: 429, payload: { ok: false, error: 'bulk_full' }, state }
        }
        const id = `bulk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
        state.bulkRequests.push({
          id,
          type,
          ...person,
          createdAt: new Date().toISOString(),
          status: 'new',
        })
        await saveState(state)
        return { code: 200, payload: null, state, id }
      })

      if (outcome.payload) return send(res, outcome.code, outcome.payload)
      return send(res, 200, { ...publicView(outcome.state), received: true, id: outcome.id })
    }

    /* ------------------------------------------------------------- admin */
    default:
      break
  }

  const ADMIN_ACTIONS = [
    'promote_waitlist',
    'cancel_reservation',
    'mark_sold',
    'reopen',
    'remove_bulk',
    'complete_bulk',
    'reset_item',
  ]

  if (!ADMIN_ACTIONS.includes(action)) {
    return send(res, 400, { ok: false, error: 'unknown_action' })
  }
  const auth = await adminAuth(req, body)
  if (auth.throttled) {
    return send(res, 429, {
      ok: false,
      error: 'pin_locked',
      message: 'PIN 입력 시도가 너무 많아요. 15분 뒤에 다시 시도해 주세요.',
    })
  }
  if (!auth.ok) {
    return send(res, 401, { ok: false, error: 'unauthorized', message: '관리자 PIN이 올바르지 않습니다.' })
  }

  const isBulkAction = action === 'remove_bulk' || action === 'complete_bulk'
  const itemId = cleanText(body.itemId, 32)
  if (!isBulkAction && !ITEM_ID.test(itemId)) {
    return send(res, 400, { ok: false, error: 'item_required', message: '품목 번호가 올바르지 않습니다.' })
  }

  const outcome = await withLock(async () => {
    const state = await loadState()

    if (isBulkAction) {
      const id = cleanText(body.id, 64)
      const index = Number.isInteger(body.index) ? body.index : -1
      const at = id ? state.bulkRequests.findIndex((row) => row.id === id) : index
      if (at < 0 || at >= state.bulkRequests.length) {
        return { code: 404, payload: { ok: false, error: 'bulk_not_found' }, state }
      }
      if (action === 'remove_bulk') state.bulkRequests.splice(at, 1)
      else state.bulkRequests[at].status = 'done'
      await saveState(state)
      return { code: 200, payload: null, state }
    }

    const entry = state.items[itemId]

    if (action === 'reopen' || action === 'reset_item') {
      state.items[itemId] = {
        status: 'available',
        reservation: null,
        waitlist: action === 'reset_item' ? [] : entry?.waitlist || [],
      }
      if (!state.items[itemId].waitlist.length) delete state.items[itemId]
      await saveState(state)
      return { code: 200, payload: null, state }
    }

    if (!entry) return { code: 404, payload: { ok: false, error: 'item_not_found' }, state }

    if (action === 'mark_sold') {
      entry.status = 'sold'
    } else if (action === 'promote_waitlist' || action === 'cancel_reservation') {
      state.items[itemId] = promoteEntry(entry)
      if (state.items[itemId].status === 'available' && !state.items[itemId].waitlist.length) {
        delete state.items[itemId]
      }
    }

    await saveState(state)
    return { code: 200, payload: null, state }
  })

  if (outcome.payload) return send(res, outcome.code, outcome.payload)
  return send(res, 200, adminView(outcome.state))
}
