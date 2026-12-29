import { useMemo, useState } from 'react'
import { Icon, StatusBadge, StatusChip } from './ui.jsx'
import ItemArt from './ItemArt.jsx'
import {
  itemBadge,
  itemNo,
  money,
  priceLabel,
  discountRate,
  photoCount,
  shortDate,
  artVariant,
  SORT_RANK,
  compact,
} from '../lib/sale.js'

/* ------------------------------------------------------------------ header */

export function SiteHeader({ settings }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="wrap flex h-[60px] items-center justify-between gap-3">
        <a href="#/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white shadow-sm">
            <Icon name="tag" className="h-[18px] w-[18px]" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-ink">{settings.title}</span>
            <span className="block text-[11px] font-medium text-ink-soft">{settings.subtitle}</span>
          </span>
        </a>
        <a href="#/admin" className="btn-ghost">
          <Icon name="lock" className="h-3.5 w-3.5" />
          관리자
        </a>
      </div>
    </header>
  )
}

/* -------------------------------------------------------------------- hero */

function InfoTile({ icon, label, value, sub }) {
  return (
    <div className="rounded-2xl border border-line/80 bg-paper/60 px-2.5 py-2 sm:px-3 sm:py-2.5">
      <dt className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-ink-soft/90 sm:text-[10.5px]">
        <Icon name={icon} className="h-3 w-3" />
        {label}
      </dt>
      <dd className="mt-0.5 text-[12px] font-bold leading-snug text-ink sm:mt-1 sm:text-[13px]">{value}</dd>
      {sub ? <dd className="mt-0.5 text-[10px] leading-snug text-ink-soft sm:text-[10.5px]">{sub}</dd> : null}
    </div>
  )
}

export function Hero({ settings, counts }) {
  const generalLabel =
    settings.pickupStart && settings.pickupEnd
      ? `${shortDate(settings.pickupStart)}~${shortDate(settings.pickupEnd)} (협의 가능)`
      : settings.pickupEnd
        ? `${shortDate(settings.pickupEnd)} 전 협의 가능`
        : null
  const largeLabel = null

  return (
    <section className="wrap mt-3 sm:mt-7">
      <div className="overflow-hidden rounded-3xl border border-line bg-white/70 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
        <div className="grid gap-4 p-4 sm:gap-6 sm:p-7 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-8">
          <div>
            <p className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-accent">
              <span className="h-1 w-1 rounded-full bg-accent" />
              Vienna · Tysons → Seoul · 2027.01
            </p>
            <h2 className="mt-2 text-[21px] font-extrabold leading-[1.28] tracking-tight text-ink sm:mt-2.5 sm:text-[29px]">
              정들었던 물건,
              <br />
              좋은 분께 넘깁니다
            </h2>
            <p className="mt-2.5 max-w-md text-[12px] leading-relaxed text-ink-soft sm:mt-3 sm:text-[13.5px]">
              {settings.intro}
            </p>
            <div className="mt-3 hidden flex-wrap gap-1.5 sm:flex sm:mt-4">
              {settings.smokeFree ? (
                <span className="pill">
                  <Icon name="leaf" className="h-3 w-3 text-sell" />
                  비흡연 · 반려동물 없음
                </span>
              ) : null}
              {settings.pickupOnly ? (
                <span className="pill">
                  <Icon name="ban" className="h-3 w-3 text-ink-soft" />
                  직접 픽업만 (No delivery)
                </span>
              ) : null}
              <span className="pill hidden sm:inline-flex">
                <Icon name="grid" className="h-3 w-3 text-ink-soft" />
                판매중 {counts.selling} · 예약 {counts.reserved} · 완료 {counts.sold}
              </span>
            </div>
          </div>

          <dl className="hidden grid-cols-2 gap-2 sm:grid">
            <InfoTile
              icon="package"
              label="픽업 기간"
              value={generalLabel || '문의'}
              sub={largeLabel ? `대형 가구 ${largeLabel}` : undefined}
            />
            <InfoTile icon="pin" label="픽업 지역" value={settings.pickupArea} />
            <InfoTile icon="cash" label="결제" value={settings.paymentMethods || '현금'} sub="픽업 현장 결제" />
            <InfoTile
              icon="chat"
              label="문의"
              value="카카오톡 1:1 오픈채팅"
              sub={settings.kakaoUrl ? undefined : '링크 준비 중'}
            />
          </dl>

          <dl className="divide-y divide-line/70 rounded-2xl border border-line/80 bg-paper/60 px-3 sm:hidden">
            <div className="flex items-center justify-between gap-3 py-1.5">
              <dt className="text-[11px] font-semibold text-ink-soft">픽업 기간</dt>
              <dd className="text-right text-[12px] font-bold text-ink">
                {generalLabel || '문의'}
                {largeLabel ? <span className="ml-1 font-medium text-ink-soft">대형 {largeLabel}</span> : null}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-1.5">
              <dt className="text-[11px] font-semibold text-ink-soft">픽업 지역</dt>
              <dd className="text-right text-[12px] font-bold text-ink">{settings.pickupArea}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-1.5">
              <dt className="text-[11px] font-semibold text-ink-soft">결제</dt>
              <dd className="text-right text-[12px] font-bold text-ink">
                {settings.paymentMethods}
                <span className="ml-1 font-medium text-ink-soft">현장 결제</span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-1.5">
              <dt className="text-[11px] font-semibold text-ink-soft">문의</dt>
              <dd className="text-right text-[12px] font-bold text-ink">
                카카오톡 1:1 오픈채팅
                {settings.kakaoUrl ? null : <span className="ml-1 font-medium text-ink-soft">준비 중</span>}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- filter bar */

export function FilterBar({ filter, onFilter, query, onQuery, counts, total, shown }) {
  const tabs = [
    { key: 'all', label: '전체', count: total },
    { key: 'selling', label: '판매중', count: counts.selling },
    { key: 'reserved', label: '예약중', count: counts.reserved },
    { key: 'sold', label: '판매완료', count: counts.sold },
  ]

  return (
    <div className="sticky top-[60px] z-20 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="wrap flex flex-wrap items-center gap-2 py-2.5">
        <div className="no-scrollbar -mx-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto px-1">
          {tabs.map((tab) => {
            const active = filter === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onFilter(tab.key)}
                className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[12.5px] font-bold transition ${
                  active
                    ? 'bg-ink text-white shadow-sm'
                    : 'border border-line bg-white/70 text-ink-soft hover:bg-white hover:text-ink'
                }`}
              >
                {tab.label}
                <span className={`ml-1 text-[11px] font-semibold ${active ? 'text-white/60' : 'text-ink-soft/60'}`}>
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        <label className="relative order-last w-full sm:order-none sm:w-52">
          <Icon name="search" className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-soft/70" />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="물건 검색"
            className="w-full rounded-full border border-line bg-white/80 py-1.5 pl-8 pr-3 text-[12.5px] outline-none transition placeholder:text-ink-soft/60 focus:border-accent/60 focus:ring-2 focus:ring-accent/10"
          />
        </label>

        <span className="hidden shrink-0 text-[11.5px] font-semibold text-ink-soft sm:block">
          {shown === total ? `${total}개` : `${shown} / ${total}개`}
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------- card */

export function ItemCard({ item, settings }) {
  const sold = item.status === 'sold'
  const rate = discountRate(item.price, item.originalPrice)
  const photos = photoCount(item)
  const badge = itemBadge(item, settings)
  const [coverFailed, setCoverFailed] = useState(false)
  // First real photo becomes the card cover; the illustration stays as fallback.
  const cover = !coverFailed ? (item.images || [])[0] : null

  return (
    <a
      href={`#/item/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_10px_30px_-12px_rgba(33,29,25,0.25)]"
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-neutral-100">
        {/* The whole item must be recognizable without opening the card, so the
            cover photo is contained (never cropped) on a light neutral ground. */}
        {cover ? (
          <img
            src={cover}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setCoverFailed(true)}
            className={`absolute inset-0 h-full w-full object-contain transition duration-500 group-hover:scale-[1.03] ${
              sold ? 'grayscale-[85%] opacity-80' : ''
            }`}
          />
        ) : (
          <ItemArt
            art={item.art}
            variant={artVariant(item, 0)}
            frame={false}
            className={`h-full w-full transition duration-500 group-hover:scale-[1.04] ${sold ? 'grayscale-[85%] opacity-80' : ''}`}
          />
        )}
        <StatusBadge status={item.status} className="absolute left-2 top-2" />
        {item.status === 'reserved' && Number(item.waitlistCount) > 0 ? (
          <span className="absolute left-2 top-[30px] rounded-full bg-white/90 px-1.5 py-[3px] text-[10px] font-bold text-reserve shadow-sm backdrop-blur-sm">
            대기 {item.waitlistCount}명
          </span>
        ) : null}
        {photos > 1 ? (
          <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-ink/55 px-1.5 py-[3px] text-[10px] font-bold text-white backdrop-blur-sm">
            <Icon name="camera" className="h-3 w-3" />
            {photos}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <p className="flex items-center gap-1 text-[10.5px] font-semibold text-ink-soft/80">
          <span className="font-mono tracking-tight">{itemNo(item)}</span>
          <span className="text-ink-soft/40">·</span>
          <span className="truncate">{item.category}</span>
        </p>

        <h3
          className={`mt-1 line-clamp-2 min-h-[34px] text-[13px] font-bold leading-[1.35] sm:text-[13.5px] ${
            sold ? 'text-ink-soft' : 'text-ink'
          }`}
        >
          {item.title}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <span
            className={`text-[16px] font-extrabold tracking-tight ${
              sold ? 'text-ink-soft' : Number(item.price) === 0 ? 'text-sell' : 'text-ink'
            }`}
          >
            {priceLabel(item)}
          </span>
          {rate !== null ? (
            <>
              <span className="text-[10.5px] font-medium text-ink-soft/70 line-through">{money(item.originalPrice)}</span>
              <span className="text-[11px] font-extrabold text-accent">{rate}%</span>
            </>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          {badge ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-accent-soft/70 px-1.5 py-[3px] text-[10px] font-bold leading-none text-accent">
              <Icon name="package" className="h-3 w-3" strokeWidth={2.2} />
              {badge}
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-ink-soft/70">
            <Icon name="eye" className="h-3 w-3" />
            {compact(item.views)}
          </span>
        </div>
      </div>
    </a>
  )
}

/* ------------------------------------------------------------------- home */

export default function HomePage({ data, filter, setFilter, query, setQuery }) {
  const { settings, items } = data

  // Hide listings without photos from the public grid (they remain in /#/admin).
  const photoItems = useMemo(
    () => items.filter((item) => Array.isArray(item.images) && item.images.length > 0),
    [items],
  )

  const counts = useMemo(
    () => ({
      selling: photoItems.filter((item) => item.status === 'selling').length,
      reserved: photoItems.filter((item) => item.status === 'reserved').length,
      sold: photoItems.filter((item) => item.status === 'sold').length,
    }),
    [photoItems],
  )

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return photoItems
      .filter((item) => (filter === 'all' ? true : item.status === filter))
      .filter((item) =>
        q ? `${item.title} ${item.category} ${itemNo(item)}`.toLowerCase().includes(q) : true,
      )
      .sort((a, b) => SORT_RANK[a.status] - SORT_RANK[b.status] || a.no - b.no)
  }, [photoItems, filter, query])

  return (
    <div className="min-h-screen pb-4">
      <SiteHeader settings={settings} />
      <Hero settings={settings} counts={counts} />
      <FilterBar
        filter={filter}
        onFilter={setFilter}
        query={query}
        onQuery={setQuery}
        counts={counts}
        total={photoItems.length}
        shown={visible.length}
      />

      <main className="wrap mt-4 sm:mt-5">
        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white/60 px-6 py-16 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-paper-2 text-ink-soft">
              <Icon name="search" className="h-5 w-5" />
            </span>
            <p className="mt-2 text-[13.5px] font-bold">조건에 맞는 물건이 없어요</p>
            <p className="mt-1 text-[12px] text-ink-soft">다른 상태 탭을 눌러 보세요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {visible.map((item) => (
              <ItemCard key={item.id} item={item} settings={settings} />
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-white/60 px-4 py-3">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-medium text-ink-soft">
            <StatusChip status="selling" />
            <span>문의는 카카오톡 1:1 오픈채팅으로 주세요.</span>
          </p>
          <p className="text-[11.5px] font-semibold text-ink-soft">
            결제 {settings.paymentMethods} · 직접 픽업만
          </p>
        </div>
      </main>

      <footer className="mt-10 border-t border-line/80 py-7">
        <div className="wrap flex flex-col gap-2.5 text-[11.5px] leading-relaxed text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <Icon name="pin" className="h-3.5 w-3.5" />
            {settings.pickupArea}
            <span className="text-ink-soft/40">·</span>
            직접 픽업만 (No delivery)
            <span className="text-ink-soft/40">·</span>
            {settings.paymentMethods}
          </p>
          <p className="flex items-center gap-3">
            <a href="#/admin" className="font-semibold underline-offset-2 hover:underline">
              관리자
            </a>
            <span className="text-ink-soft/60">© 2027 {settings.title}</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
