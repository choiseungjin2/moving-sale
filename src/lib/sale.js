// Shared status metadata, labels and formatting helpers.

export const STATUS_KEYS = ['selling', 'reserved', 'sold']

export const STATUS = {
  selling: {
    label: '판매중',
    badge: 'bg-sell text-white',
    chip: 'border-sell/25 bg-sell-soft text-sell',
    dot: 'bg-sell',
    ring: 'ring-sell/20',
  },
  reserved: {
    label: '예약중',
    badge: 'bg-reserve text-white',
    chip: 'border-reserve/25 bg-reserve-soft text-reserve',
    dot: 'bg-reserve',
    ring: 'ring-reserve/20',
  },
  sold: {
    label: '판매완료',
    badge: 'bg-ink/55 text-white',
    chip: 'border-line bg-sold-soft text-sold',
    dot: 'bg-sold',
    ring: 'ring-sold/20',
  },
}

export const SORT_RANK = { selling: 0, reserved: 1, sold: 2 }

export const money = (value) => {
  if (value === null || value === undefined || value === '') return null
  const n = Number(value)
  if (!Number.isFinite(n)) return null
  return '$' + n.toLocaleString('en-US')
}

export const priceText = (item) => money(item?.price) ?? '가격 문의'

/** Price shown on cards and detail: 0 becomes 무료 나눔 instead of $0. */
export const priceLabel = (item) => {
  const price = item?.price
  if (price !== null && price !== undefined && price !== '' && Number(price) === 0) return '무료 나눔'
  return priceText(item)
}

export const discountRate = (price, original) => {
  const p = Number(price)
  const o = Number(original)
  if (!Number.isFinite(p) || !Number.isFinite(o) || o <= p || o <= 0) return null
  return Math.round((1 - p / o) * 100)
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

const toDate = (iso) => {
  if (!iso) return null
  const d = new Date(`${iso}T00:00:00`)
  return Number.isNaN(d.getTime()) ? null : d
}

/** 2027-01-17 -> "1/17" */
export const shortDate = (iso) => {
  const d = toDate(iso)
  if (!d) return ''
  return `${d.getMonth() + 1}/${d.getDate()}`
}

/** 2027-01-17 -> "2027년 1월 17일 (일)" */
export const longDate = (iso) => {
  const d = toDate(iso)
  if (!d) return ''
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})`
}

/** Range label used on badges: "1/22 전 협의" or "1/22 픽업" */
export const pickupBadge = (start, end) => {
  const s = shortDate(start)
  const e = shortDate(end)
  if (s && e) return s === e ? `${s} 픽업` : `${s}~${e} 픽업`
  if (!s && e) return `${e} 전 협의`
  if (s) return `${s} 픽업`
  return null
}

/** Range label used inside the detail sheet */
export const pickupRangeText = (start, end) => {
  const s = toDate(start)
  const e = toDate(end)
  if (!s && !e) return null
  if (!s && e) return `${longDate(end)} 전 (날짜 협의 가능)`
  if (s && e) {
    if (s.getTime() === e.getTime()) return longDate(start)
    const head = `${s.getFullYear()}년 ${s.getMonth() + 1}월 ${s.getDate()}일 (${WEEKDAYS[s.getDay()]})`
    const tail =
      s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()
        ? `${e.getDate()}일 (${WEEKDAYS[e.getDay()]})`
        : `${e.getMonth() + 1}월 ${e.getDate()}일 (${WEEKDAYS[e.getDay()]})`
    return `${head} ~ ${tail}`
  }
  return longDate(start || end)
}

/** Pickup window that a given item actually uses (its own dates, else the site default). */
export const itemPickup = (item, settings) => {
  const start = item?.pickupStart || settings?.pickupStart || ''
  const end = item?.pickupEnd || settings?.pickupEnd || ''
  return { start, end }
}

export const itemBadge = (item, settings) => {
  const { start, end } = itemPickup(item, settings)
  return pickupBadge(start, end)
}

export const ART_VARIANTS = 5

/** Spread the illustration palettes across the list so cards don't look identical. */
export const artVariant = (item, index = 0) => ((Number(item?.no) || 0) + index) % ART_VARIANTS

export const photoCount = (item) => {
  if (!item) return 0
  const art = Math.max(0, Math.min(6, Number(item.artCount ?? (item.art ? 1 : 0)) || 0))
  const urls = Array.isArray(item.images) ? item.images.filter(Boolean).length : 0
  return art + urls
}

export const itemNo = (item) => `No.${String(item?.no ?? 0).padStart(3, '0')}`

export const compact = (n) => {
  const v = Number(n) || 0
  return v >= 10000 ? `${Math.round(v / 1000)}k` : String(v)
}

export const sceneLabel = {
  car: '자동차',
  dining: '식탁·의자',
  bed: '침대·매트리스',
  desk: '책상',
  kitchen: '주방',
  kids: '유아·장난감',
  tv: 'TV·가전',
  rug: '러그·화분',
  lamp: '조명',
  piano: '피아노',
  bike: '자전거',
  books: '책·책장',
  golf: '골프',
  printer: '프린터',
  iron: '다리미',
  vacuum: '청소기',
  shelf: '선반·수납',
  pot: '밥솥·압력솥',
  appliance: '전자레인지',
  coffee: '커피머신',
  vase: '꽃병',
  ball: '짐볼',
  hanger: '옷걸이',
  box: '기타 물건',
}

export const SCENES = Object.keys(sceneLabel)
