// Talks to /api/state (Vercel serverless + Upstash Redis).
// When the API is not there (local `npm run dev`, GitHub Pages), every call
// resolves to null / { ok: false } and the site keeps working from
// localStorage only.

const ADMIN_PIN_KEY = 'moving-sale.admin.pin'

export function stateUrl() {
  const base = typeof document !== 'undefined' ? document.baseURI : 'http://localhost/'
  try {
    return new URL('api/state', base).toString()
  } catch {
    return '/api/state'
  }
}

export function getAdminPin() {
  try {
    return sessionStorage.getItem(ADMIN_PIN_KEY) || ''
  } catch {
    return ''
  }
}

export function setAdminPin(pin) {
  try {
    if (pin) sessionStorage.setItem(ADMIN_PIN_KEY, pin)
    else sessionStorage.removeItem(ADMIN_PIN_KEY)
  } catch {
    /* ignore */
  }
}

/** Shared status of every item + bulk counters. null when the API is unreachable. */
export async function fetchSharedState({ adminPin } = {}) {
  const pin = adminPin ?? getAdminPin()
  try {
    const res = await fetch(stateUrl(), {
      headers: pin ? { 'x-admin-pin': pin } : undefined,
      cache: 'no-store',
    })
    if (!res.ok) return null
    const json = await res.json()
    return json && typeof json === 'object' ? json : null
  } catch {
    return null
  }
}

/**
 * POST an action. Resolves to { ok, status, data } where data is the fresh
 * shared state on success, or { error, message } on failure.
 */
export async function postAction(payload) {
  try {
    const res = await fetch(stateUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json().catch(() => null)
    return { ok: res.ok, status: res.status, data }
  } catch {
    return { ok: false, status: 0, data: null }
  }
}

export const ERROR_TEXT = {
  already_reserved: '방금 다른 분이 예약했어요. 대기 신청으로 남겨 주세요.',
  sold: '이미 판매가 완료된 물건이에요.',
  not_reserved: '아직 예약 전인 물건이에요. 예약하기를 눌러 주세요.',
  waitlist_full: '대기 신청이 가득 찼어요. 판매자에게 직접 문의해 주세요.',
  bulk_full: '일괄 양도 신청이 너무 많아요. 잠시 후 다시 시도해 주세요.',
  name_required: '이름(닉네임)을 입력해 주세요.',
  contact_required: '연락처(오픈카톡 ID 또는 전화번호)를 입력해 주세요.',
  unauthorized: '관리자 PIN이 올바르지 않습니다.',
  item_not_found: '이 물건을 찾을 수 없어요.',
  server_error: '서버 오류가 났어요. 잠시 후 다시 시도해 주세요.',
}

export function errorText(result) {
  const key = result?.data?.error
  return ERROR_TEXT[key] || result?.data?.message || '처리하지 못했어요. 잠시 후 다시 시도해 주세요.'
}
