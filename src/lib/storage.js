import { DEFAULT_SETTINGS, seedData } from '../data/seed.js'

const KEY = 'moving-sale.data.v2'

const clone = (value) => JSON.parse(JSON.stringify(value))

// The intro text visitors saved before it was rewritten (see DEFAULT_SETTINGS).
// A saved copy that still carries it — or an empty one — picks up the new text.
const PREVIOUS_INTRO =
  '2027년 1월, 가족이 한국으로 돌아갑니다. 그동안 정들어 함께한 물건들을 좋은 분께 넘기려 합니다. 모든 물건은 비흡연·반려동물 없는 집에서 사용했습니다.'

/** Fill in anything a hand-made / older JSON file might be missing. */
export function normalizeData(input) {
  const base = seedData()
  if (!input || typeof input !== 'object') return base

  const settings = { ...DEFAULT_SETTINGS, ...(input.settings || {}) }
  // Force unified pickup window (1/17~1/22, negotiable) over stale localStorage copies.
  if (settings.pickupEnd === '2027-01-26') settings.pickupEnd = '2027-01-22'
  if (settings.largePickupStart === '2027-01-23' || settings.largePickupEnd === '2027-01-26') {
    settings.largePickupStart = ''
    settings.largePickupEnd = ''
  }
  // A saved copy from before the open-chat link existed has an empty value;
  // fill it from the default so the inquiry button works for everyone.
  if (!String(settings.kakaoUrl || '').trim()) settings.kakaoUrl = DEFAULT_SETTINGS.kakaoUrl
  const intro = String(settings.intro || '').trim()
  if (
    !intro ||
    intro === PREVIOUS_INTRO ||
    intro ===
      '2027년 1월, 가족이 한국으로 돌아갑니다. 그동안 정들어 함께한 물건들을 좋은 분께 넘기려 합니다. 모든 물건은 비흡연 · 반려동물 없는 4인 가족(초등 저학년 2)이 깨끗하게 사용한 물건입니다.' ||
    intro ===
      '2027년 1월, 가족이 한국으로 돌아갑니다. 그동안 정들어 함께한 물건들을 좋은 분께 넘기려 합니다. 모든 물건은 비흡연 · 반려동물 없는 4인 가족(초등 저학년 2)이 깨끗하게 사용한 물건입니다. 픽업 기간은 1/17~1/22 (협의 가능)입니다.'
  ) {
    settings.intro = DEFAULT_SETTINGS.intro
  }
  const items = Array.isArray(input.items) ? input.items : base.items

  const cleaned = items
    .filter((item) => item && typeof item === 'object')
    .map((item, index) => ({
      id: String(item.id || `itm_${Date.now()}_${index}`),
      no: Number(item.no) || index + 1,
      title: String(item.title || '이름 없는 물건'),
      category: String(item.category || '기타'),
      price:
        item.price === null || item.price === undefined || item.price === ''
          ? null
          : Number(item.price) || 0,
      priceNote: typeof item.priceNote === 'string' ? item.priceNote : '',
      originalPrice:
        item.originalPrice === null || item.originalPrice === undefined || item.originalPrice === ''
          ? null
          : Number(item.originalPrice) || null,
      status: ['selling', 'reserved', 'sold'].includes(item.status) ? item.status : 'selling',
      art: typeof item.art === 'string' ? item.art : 'box',
      artCount: Math.max(0, Math.min(6, Number(item.artCount ?? 1) || 0)),
      images: Array.isArray(item.images) ? item.images.filter((u) => typeof u === 'string' && u.trim()) : [],
      views: Math.max(0, Number(item.views) || 0),
      rev: Math.max(0, Number(item.rev) || 0),
      pickupStart:
        item.pickupStart === '2027-01-23' && item.pickupEnd === '2027-01-26'
          ? null
          : item.pickupStart || null,
      pickupEnd:
        item.pickupStart === '2027-01-23' && item.pickupEnd === '2027-01-26'
          ? null
          : item.pickupEnd || null,
      createdAt: item.createdAt || new Date().toISOString().slice(0, 10),
      description: String(item.description || ''),
    }))

  return {
    version: 2,
    seedVersion: Math.max(0, Number(input.seedVersion) || 0),
    removedSeedIds: Array.isArray(input.removedSeedIds)
      ? input.removedSeedIds.filter((id) => typeof id === 'string' && id.trim())
      : [],
    updatedAt: input.updatedAt || new Date().toISOString(),
    settings,
    items: cleaned,
  }
}

// Content fields the owner rewrites from seed.js when a listing is updated.
const SEED_CONTENT_FIELDS = [
  'title',
  'category',
  'price',
  'originalPrice',
  'priceNote',
  'art',
  'artCount',
  'images',
  'description',
  'pickupStart',
  'pickupEnd',
]

/**
 * A returning visitor keeps their copy in localStorage, so seed.js edits never
 * reach them on their own. When a seeded item's `rev` is newer than the stored
 * one, copy the owner's submitted content over it and leave everything the
 * visitor/owner already set (status, views, created date) alone. Settings are
 * never touched, and items the owner added by hand are left as they are.
 */
export function applySeedRevisions(data) {
  const seed = seedData()
  const fresh = new Map(seed.items.map((item) => [item.id, item]))
  let changed = false

  // Listings the owner withdrew from seed.js disappear from saved copies too.
  const removedBySeed = new Set(seed.removedSeedIds || [])
  const keptItems = data.items.filter((stored) => !removedBySeed.has(stored.id))
  if (keptItems.length !== data.items.length) changed = true

  const items = keptItems.map((stored) => {
    const next = fresh.get(stored.id)
    if (!next || (Number(next.rev) || 0) <= (Number(stored.rev) || 0)) return stored
    changed = true
    const patch = {}
    SEED_CONTENT_FIELDS.forEach((field) => {
      if (next[field] !== undefined) patch[field] = next[field]
    })
    return {
      ...stored,
      ...patch,
      images: Array.isArray(next.images) ? [...next.images] : stored.images,
      rev: next.rev,
      status: stored.status,
      views: stored.views,
      createdAt: stored.createdAt,
    }
  })

  // A listing that was added to seed.js after this visitor saved their copy
  // exists only in localStorage's absence, so append it. Only owner-curated
  // listings (rev > 0) are appended, and anything the owner deleted from
  // /#/admin is skipped, so nothing the visitor removed comes back.
  const storedVersion = Math.max(0, Number(data.seedVersion) || 0)
  if (storedVersion < (Number(seed.seedVersion) || 0)) {
    const known = new Set(items.map((item) => item.id))
    const removed = new Set(data.removedSeedIds || [])
    seed.items.forEach((item) => {
      if (known.has(item.id) || removed.has(item.id)) return
      if (!(Number(item.rev) || 0)) return
      items.push({ ...clone(item), images: [...(item.images || [])] })
      changed = true
    })
  }

  const seedVersion = Math.max(storedVersion, Number(seed.seedVersion) || 0)
  const removedSeedIds = Array.from(new Set([...(data.removedSeedIds || []), ...removedBySeed]))
  return changed
    ? { ...data, seedVersion, removedSeedIds, updatedAt: new Date().toISOString(), items }
    : { ...data, removedSeedIds }
}

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return applySeedRevisions(normalizeData(JSON.parse(raw)))
  } catch (error) {
    console.warn('[moving-sale] 저장된 데이터를 읽지 못했습니다. 기본 데이터로 시작합니다.', error)
  }
  return seedData()
}

export function saveData(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch (error) {
    console.warn('[moving-sale] 저장에 실패했습니다.', error)
    return false
  }
}

export function clearSaved() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
}

export function downloadJson(data, fileName) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName || `moving-sale-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export function readJsonFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        resolve(normalizeData(JSON.parse(String(reader.result))))
      } catch (error) {
        reject(error)
      }
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsText(file)
  })
}

export function storageBytes() {
  try {
    const raw = localStorage.getItem(KEY) || ''
    return new Blob([raw]).size
  } catch {
    return 0
  }
}

export function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text))
  }
  return Promise.resolve(fallbackCopy(text))
}

function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-1000px'
  document.body.appendChild(area)
  area.select()
  try {
    document.execCommand('copy')
  } catch {
    /* ignore */
  }
  area.remove()
}

export { KEY as STORAGE_KEY, clone }
