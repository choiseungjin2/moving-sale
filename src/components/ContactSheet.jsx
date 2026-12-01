import { Icon, Modal } from './ui.jsx'
import { itemNo, itemPickup, pickupRangeText } from '../lib/sale.js'
import { copyText } from '../lib/storage.js'

function ActionRow({ icon, title, subtitle, onClick, href }) {
  const inner = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-bold text-ink">{title}</span>
        <span className="block truncate text-[11.5px] text-ink-soft">{subtitle}</span>
      </span>
      <Icon name={href ? 'right' : 'copy'} className="h-4 w-4 shrink-0 text-ink-soft/60" />
    </>
  )

  const className =
    'flex w-full items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 text-left transition hover:border-accent/30 hover:bg-paper/60 active:scale-[0.995]'

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={`${className} cursor-pointer`}>
      {inner}
    </button>
  )
}

export default function ContactSheet({ item, settings, onClose, notify }) {
  if (!item) return null

  const { start, end } = itemPickup(item, settings)
  const range = pickupRangeText(start, end)
  const message = `안녕하세요! 무빙세일 ${itemNo(item)} "${item.title}" 문의드립니다.\n아직 판매 중일까요? ${range ? `${range} 사이에 ` : ''}${settings.pickupArea}에서 픽업 가능합니다.`

  const link =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#/item/${item.id}`
      : `#/item/${item.id}`

  const copy = async (text, label) => {
    await copyText(text)
    notify?.(label)
  }

  return (
    <Modal open={!!item} onClose={onClose} className="max-w-md sm:rounded-3xl">
      <div className="rounded-t-3xl bg-white p-5 sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[17px] font-extrabold tracking-tight">구매 문의</h3>
            <p className="mt-1 text-[12px] text-ink-soft">
              {itemNo(item)} · {item.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-ink-soft transition hover:bg-paper-2 hover:text-ink"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          {settings.kakaoUrl ? (
            <ActionRow
              icon="chat"
              title="카카오톡 1:1 오픈채팅"
              subtitle="가장 빠르게 답장드려요"
              href={settings.kakaoUrl}
            />
          ) : (
            <div className="flex items-start gap-2 rounded-xl border border-reserve/25 bg-reserve-soft px-3 py-2.5">
              <Icon name="chat" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-reserve" />
              <p className="text-[11.5px] leading-relaxed text-reserve">
                오픈채팅 링크가 아직 등록되지 않았어요. 아래 이메일로 문의해 주시면 바로 안내드립니다.
              </p>
            </div>
          )}

          <ActionRow
            icon="chat"
            title="문의 문구 복사"
            subtitle="물건 이름과 픽업 일정이 담겨 있어요"
            onClick={() => copy(message, '문의 문구를 복사했어요')}
          />
          <ActionRow
            icon="mail"
            title="이메일 복사"
            subtitle={settings.contactEmail}
            onClick={() => copy(settings.contactEmail, '이메일 주소를 복사했어요')}
          />
          <ActionRow
            icon="link"
            title="이 매물 링크 복사"
            subtitle="가족·지인에게 공유할 때"
            onClick={() => copy(link, '매물 링크를 복사했어요')}
          />
        </div>

        <div className="mt-4 rounded-xl bg-paper px-3.5 py-3">
          <p className="text-[10.5px] font-bold uppercase tracking-wide text-ink-soft/80">안내</p>
          <ul className="mt-1.5 space-y-1.5 text-[11.5px] leading-relaxed text-ink-soft">
            <li className="flex items-start gap-1.5">
              <Icon name="cash" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              결제는 픽업 당일 현장에서 {settings.paymentMethods || 'Zelle / Venmo'}로 진행합니다.
            </li>
            <li className="flex items-start gap-1.5">
              <Icon name="ban" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              직접 픽업만 가능합니다 (배송·택배 없음).
            </li>
            <li className="flex items-start gap-1.5">
              <Icon name="package" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              픽업 {range ? range : '일정은 문의'} · {settings.pickupArea}
            </li>
            {settings.smokeFree ? (
              <li className="flex items-start gap-1.5">
                <Icon name="leaf" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                비흡연 · 반려동물 없는 4인 가족이 사용했습니다.
              </li>
            ) : null}
          </ul>
        </div>

        <button type="button" onClick={onClose} className="btn-soft mt-4 w-full">
          닫기
        </button>
      </div>
    </Modal>
  )
}
