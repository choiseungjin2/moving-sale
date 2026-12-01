import { useEffect, useMemo, useState } from 'react'
import ItemArt from './ItemArt.jsx'
import { Field, Icon, Modal } from './ui.jsx'
import {
  STATUS,
  itemNo,
  money,
  priceLabel,
  discountRate,
  photoCount,
  itemPickup,
  pickupRangeText,
  artVariant,
} from '../lib/sale.js'
import { errorText } from '../lib/api.js'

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

/* ------------------------------------------------------- reserve / waitlist */

function RequestForm({ mode, item, waitlistCount, onCancel, onSubmit }) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const reserving = mode === 'reserve'

  const submit = async (event) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('이름(닉네임)을 입력해 주세요.')
      return
    }
    if (contact.trim().length < 2) {
      setError('오픈카톡 ID나 전화번호를 입력해 주세요.')
      return
    }
    setBusy(true)
    setError('')
    const result = await onSubmit({ name: name.trim(), contact: contact.trim(), note: note.trim() })
    setBusy(false)
    if (!result?.ok) {
      setError(errorText(result))
      return
    }
    onCancel({ done: true })
  }

  return (
    <form onSubmit={submit} className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[12.5px] font-extrabold text-ink">
          {reserving ? '예약 신청' : `대기 신청 (현재 ${waitlistCount}명 대기)`}
        </p>
        <button
          type="button"
          onClick={() => onCancel({})}
          className="cursor-pointer text-[11.5px] font-semibold text-ink-soft hover:text-ink"
        >
          닫기
        </button>
      </div>

      <p className="rounded-lg bg-paper px-2.5 py-2 text-[11px] leading-relaxed text-ink-soft">
        {reserving
          ? '예약하면 이 물건이 바로 [예약중]으로 바뀌고, 판매자가 확인해 연락드립니다. 다른 분이 먼저 예약했다면 대기 신청으로 안내드려요.'
          : '앞 순위 예약이 불발되면 대기 순서대로 연락드립니다. 연락처는 판매자만 볼 수 있어요.'}
      </p>

      <div className="grid grid-cols-2 gap-2">
        <Field label="이름 / 닉네임">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            placeholder="예) 김은지"
            className="input py-2 text-[13px]"
            autoFocus
          />
        </Field>
        <Field label="연락처">
          <input
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            maxLength={80}
            placeholder="오픈카톡 ID / 전화번호"
            className="input py-2 text-[13px]"
          />
        </Field>
      </div>

      <Field label="한마디 (선택)">
        <input
          value={note}
          onChange={(event) => setNote(event.target.value)}
          maxLength={300}
          placeholder="픽업 가능한 시간 등"
          className="input py-2 text-[13px]"
        />
      </Field>

      {error ? <p className="text-[11.5px] font-semibold text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={busy}
        className={`w-full rounded-xl py-3 text-[13.5px] font-bold text-white transition active:scale-[0.99] disabled:opacity-60 ${
          reserving ? 'bg-sell hover:brightness-95' : 'bg-reserve hover:brightness-95'
        }`}
      >
        {busy ? '신청 중…' : reserving ? '예약 확정하기' : '대기 신청하기'}
      </button>
    </form>
  )
}

/* ------------------------------------------------------------------ detail */

export default function ItemDetail({
  item,
  settings,
  sharedOn,
  onClose,
  onInquire,
  onReserve,
  onWaitlist,
}) {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState(null) // null | 'reserve' | 'waitlist'
  const [done, setDone] = useState(null) // null | 'reserve' | 'waitlist'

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
    setMode(null)
    setDone(null)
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
  const reserved = item.status === 'reserved'
  const waitlistCount = Number(item.waitlistCount) || 0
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
                  {reserved && waitlistCount > 0 ? (
                    <span className="absolute left-2 top-[30px] rounded-full bg-white/90 px-2 py-[3px] text-[10.5px] font-bold text-reserve shadow-sm backdrop-blur">
                      대기 {waitlistCount}명
                    </span>
                  ) : null}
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
                <span
                  className={`text-[26px] font-extrabold leading-none tracking-tight ${
                    item.price === null ? 'text-ink-soft' : Number(item.price) === 0 ? 'text-sell' : 'text-ink'
                  }`}
                >
                  {priceLabel(item)}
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
                <InfoRow icon="cash" label="결제" value={settings.paymentMethods || '현금'} sub="픽업 현장 결제" />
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

              <p className="mt-4 text-[10.5px] leading-relaxed text-ink-soft/70">
                사진은 실물과 다를 수 있어요. 픽업 전 상태 확인을 원하시면 신청 한마디에 적어 주세요.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-line bg-white/95 px-4 py-3 safe-bottom sm:px-5">
          {done ? (
            <div className="rounded-xl bg-sell-soft px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-sell">
                <Icon name="check" className="h-4 w-4" />
                {done === 'reserve' ? '예약이 완료되었어요' : '대기 신청이 완료되었어요'}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-sell/90">
                {done === 'reserve'
                  ? '판매자가 확인하고 연락드립니다. 취소가 필요하면 판매자에게 문의해 주세요.'
                  : '앞 순위 예약이 불발되면 대기 순서대로 연락드립니다.'}
              </p>
              <button type="button" onClick={() => setDone(null)} className="btn-soft mt-2 w-full py-2 text-[12.5px]">
                확인
              </button>
            </div>
          ) : mode && sharedOn ? (
            <RequestForm
              mode={mode}
              item={item}
              waitlistCount={waitlistCount}
              onSubmit={mode === 'reserve' ? (person) => onReserve(item, person) : (person) => onWaitlist(item, person)}
              onCancel={({ done: finished }) => {
                const was = mode
                setMode(null)
                if (finished) setDone(was)
              }}
            />
          ) : (
            <>
              {sold ? (
                <button
                  type="button"
                  disabled
                  className="w-full rounded-xl bg-ink/25 py-3.5 text-[14px] font-bold text-white"
                >
                  판매가 완료된 물건입니다
                </button>
              ) : reserved ? (
                <button
                  type="button"
                  onClick={() => (sharedOn ? setMode('waitlist') : onInquire(item))}
                  className="w-full rounded-xl bg-reserve py-3.5 text-[14px] font-bold text-white transition hover:brightness-95 active:scale-[0.99]"
                >
                  {sharedOn ? `대기 신청하기 (현재 ${waitlistCount}명 대기)` : '예약중 · 판매자에게 문의하기'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => (sharedOn ? setMode('reserve') : onInquire(item))}
                  className="w-full rounded-xl bg-sell py-3.5 text-[14px] font-bold text-white transition hover:brightness-95 active:scale-[0.99]"
                >
                  {sharedOn ? '예약하기' : '구매 문의하기'}
                </button>
              )}

              {sharedOn && !sold ? (
                <button
                  type="button"
                  onClick={() => onInquire(item)}
                  className="mt-1.5 w-full rounded-xl py-2.5 text-[12.5px] font-semibold text-ink-soft transition hover:bg-paper-2 hover:text-ink"
                >
                  카카오톡 · 이메일로 문의하기
                </button>
              ) : null}

              <p className="mt-1.5 text-center text-[10.5px] font-medium text-ink-soft">
                {sharedOn
                  ? `연락처는 판매자만 확인합니다 · ${settings.paymentMethods} · 직접 픽업만`
                  : `카카오톡 1:1 오픈채팅 · ${settings.paymentMethods} · 직접 픽업만`}
              </p>
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
