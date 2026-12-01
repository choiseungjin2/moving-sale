import { useEffect, useMemo, useState } from 'react'
import ItemArt from './ItemArt.jsx'
import { Icon, Modal } from './ui.jsx'
import { STATUS, itemNo, money, discountRate, photoCount, itemPickup, pickupRangeText, artVariant } from '../lib/sale.js'

function InfoRow({ icon, label, value, sub }) {
  return (
    <div className="flex gap-2.5 py-2.5">
      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-paper text-ink-soft">
        <Icon name={icon} className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0">
        <p className="text-[10.5px] font-bold uppercase tracking-wide text-ink-soft/80">{label}</p>
        <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-ink">
          {value}
          {sub ? <span className="ml-1.5 font-medium text-ink-soft">{sub}</span> : null}
        </p>
      </div>
    </div>
  )
}

export default function ItemDetail({ item, settings, onClose, onInquire }) {
  const [index, setIndex] = useState(0)

  const photos = useMemo(() => {
    if (!item) return []
    const list = []
    const artCount = Math.max(0, Math.min(6, Number(item.artCount) || 0))
    for (let i = 0; i < artCount; i += 1)
      list.push({ type: 'art', art: item.art, variant: artVariant(item, i), key: `art-${i}` })
    ;(item.images || []).forEach((src, i) => list.push({ type: 'url', src, key: `url-${i}` }))
    return list.length ? list : [{ type: 'art', art: 'box', variant: 0, key: 'fallback' }]
  }, [item])

  useEffect(() => {
    setIndex(0)
  }, [item?.id])

  useEffect(() => {
    if (!item) return undefined
    const onKey = (event) => {
      if (event.key === 'ArrowRight') setIndex((i) => (i + 1) % photos.length)
      if (event.key === 'ArrowLeft') setIndex((i) => (i - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [item, photos.length])

  if (!item) return null

  const status = STATUS[item.status] || STATUS.selling
  const sold = item.status === 'sold'
  const rate = discountRate(item.price, item.originalPrice)
  const { start, end } = itemPickup(item, settings)
  const range = pickupRangeText(start, end)
  const current = photos[Math.min(index, photos.length - 1)]
  const total = photoCount(item)

  return (
    <Modal open={!!item} onClose={onClose} className="sm:max-w-4xl">
      <div className="flex max-h-[94vh] flex-col rounded-t-3xl bg-white sm:max-h-[88vh] sm:rounded-3xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="absolute right-3 top-3 z-20 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/90 text-ink shadow-md ring-1 ring-black/5 backdrop-blur transition hover:bg-white"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid md:grid-cols-[1.05fr_1fr]">
            {/* gallery */}
            <div className="md:border-r md:border-line/70">
              <div className="bg-paper-2 md:sticky md:top-0">
              {/* Real photos keep their own aspect (portrait 3:4 or landscape 4:3)
                  so nothing gets cropped; illustrations use a 4:3 frame. */}
              <div
                className={`relative w-full overflow-hidden bg-paper-2 ${
                  current.type === 'url' ? '' : 'aspect-[4/3]'
                }`}
              >
                {current.type === 'url' ? (
                  <img
                    src={current.src}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="mx-auto block h-auto max-h-[74vh] w-full object-contain"
                  />
                ) : (
                  <ItemArt art={current.art} variant={current.variant} frame={false} className="h-full w-full" />
                )}

                {photos.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setIndex((i) => (i - 1 + photos.length) % photos.length)}
                      aria-label="이전 사진"
                      className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/85 text-ink shadow ring-1 ring-black/5 hover:bg-white"
                    >
                      <Icon name="left" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIndex((i) => (i + 1) % photos.length)}
                      aria-label="다음 사진"
                      className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/85 text-ink shadow ring-1 ring-black/5 hover:bg-white"
                    >
                      <Icon name="right" className="h-4 w-4" />
                    </button>
                    <span className="absolute bottom-2 right-2 rounded-full bg-ink/60 px-2 py-0.5 text-[10.5px] font-bold text-white backdrop-blur">
                      {index + 1} / {photos.length}
                    </span>
                  </>
                ) : null}
                <span
                  className={`absolute left-2 top-2 rounded-full px-2 py-[3px] text-[11px] font-bold text-white shadow-sm ${status.badge}`}
                >
                  {status.label}
                </span>
              </div>

              {photos.length > 1 ? (
                <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 py-2.5">
                  {photos.map((photo, i) => (
                    <button
                      key={photo.key}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${i + 1}번째 사진`}
                      className={`h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                        i === index ? 'border-accent' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      {photo.type === 'url' ? (
                        <img src={photo.src} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <ItemArt art={photo.art} variant={photo.variant} frame={false} className="h-full w-full" />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="h-3" />
              )}
              </div>
            </div>

            {/* info */}
            <div className="p-4 sm:p-5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-soft">
                <span className="font-mono">{itemNo(item)}</span>
                <span className="text-ink-soft/40">·</span>
                <span>{item.category}</span>
              </p>

              <h2 className="mt-1 text-[19px] font-extrabold leading-snug tracking-tight text-ink sm:text-[21px]">
                {item.title}
              </h2>
              {item.price === null && item.priceNote ? (
                <p className="mt-1 text-[11.5px] font-semibold text-accent">{item.priceNote}</p>
              ) : null}

              <div className="mt-3 flex flex-wrap items-end gap-x-2 gap-y-1">
                <span className={`text-[26px] font-extrabold leading-none tracking-tight ${item.price === null ? 'text-ink-soft' : 'text-ink'}`}>
                  {money(item.price) ?? '가격 문의'}
                </span>
                {rate !== null ? (
                  <>
                    <span className="text-[12px] font-medium text-ink-soft/70 line-through">
                      {money(item.originalPrice)}
                    </span>
                    <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11.5px] font-extrabold text-accent">
                      {rate}% 할인
                    </span>
                  </>
                ) : null}
              </div>
              {item.price !== null && item.priceNote ? (
                <p className="mt-1 text-[11.5px] font-semibold text-accent">{item.priceNote}</p>
              ) : null}

              <div className="mt-4 divide-y divide-line/70 border-y border-line/70">
                <InfoRow icon="package" label="픽업 기간" value={range || '문의'} />
                <InfoRow icon="pin" label="픽업 지역" value={settings.pickupArea} />
                <InfoRow icon="ban" label="픽업 방식" value="직접 픽업만 (No delivery)" />
                <InfoRow icon="cash" label="결제" value={settings.paymentMethods || '현금'} />
                <InfoRow
                  icon="eye"
                  label="조회"
                  value={`${item.views ?? 0}회`}
                  sub={total > 1 ? `· 사진 ${total}장` : undefined}
                />
              </div>

              <div className="mt-4">
                <h3 className="text-[11px] font-bold uppercase tracking-wide text-ink-soft/80">상세 설명</h3>
                <p className="mt-1.5 whitespace-pre-line text-[13px] leading-[1.75] text-ink/90">
                  {item.description ||
                    '자세한 구성과 상태는 문의로 안내드립니다. 픽업 전에 직접 확인하실 수 있어요.'}
                </p>
              </div>

              {settings.smokeFree ? (
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-sell-soft/70 px-3 py-2.5">
                  <Icon name="leaf" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sell" />
                  <p className="text-[11.5px] leading-relaxed text-sell">
                    비흡연 · 반려동물 없는 집에서 사용한 물건입니다.
                  </p>
                </div>
              ) : null}

              <p className="mt-4 text-[10.5px] leading-relaxed text-ink-soft/70">
                사진은 실물과 다를 수 있어요. 픽업 전 상태 확인을 원하시면 문의 문구에 적어 주세요.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-line bg-white/95 px-4 py-3 safe-bottom sm:px-5">
          <button
            type="button"
            onClick={() => !sold && onInquire(item)}
            disabled={sold}
            className="w-full rounded-xl bg-ink py-3.5 text-[14px] font-bold text-white transition hover:bg-black active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-ink/25"
          >
            {sold ? '판매가 완료된 물건입니다' : item.status === 'reserved' ? '예약중 · 문의하기' : '구매 문의하기'}
          </button>
          <p className="mt-1.5 text-center text-[10.5px] font-medium text-ink-soft">
            카카오톡 1:1 오픈채팅 · {settings.paymentMethods} · 직접 픽업만
          </p>
        </div>
      </div>
    </Modal>
  )
}
