import { useEffect, useMemo, useRef, useState } from 'react'
import ItemArt from './ItemArt.jsx'
import { Confirm, Field, Icon, Segmented } from './ui.jsx'
import { DEFAULT_SETTINGS, seedData, seedItems } from '../data/seed.js'
import { SCENES, STATUS, itemBadge, itemNo, money, priceLabel, sceneLabel, shortDate } from '../lib/sale.js'
import { clearSaved, downloadJson, readJsonFile, storageBytes } from '../lib/storage.js'

const SESSION_KEY = 'moving-sale.admin.session'

/* ------------------------------------------------------------------- gate */

function PinGate({ onVerify, onExit }) {
  const [value, setValue] = useState('')
  const [wrong, setWrong] = useState(false)
  const busy = useRef(false)

  const check = async (candidate) => {
    if (busy.current) return
    busy.current = true
    const ok = await onVerify(candidate)
    busy.current = false
    if (ok) return
    setWrong(true)
    window.setTimeout(() => {
      setValue('')
      setWrong(false)
    }, 800)
  }

  const onChange = (raw) => {
    const next = raw.replace(/[^0-9]/g, '').slice(0, 4)
    setValue(next)
    if (next.length === 4) check(next)
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className={`w-full max-w-xs text-center ${wrong ? 'anim-shake' : ''}`}>
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white">
          <Icon name="lock" className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-[19px] font-extrabold tracking-tight">관리자 페이지</h1>
        <p className="mt-1 text-[12px] text-ink-soft">PIN 4자리를 입력해 주세요.</p>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            if (value.length === 4) check(value)
          }}
        >
          <input
            value={value}
            onChange={(event) => onChange(event.target.value)}
            inputMode="numeric"
            type="password"
            autoFocus
            placeholder="••••"
            className={`mt-5 w-full rounded-2xl border bg-white px-4 py-3.5 text-center text-[22px] font-bold tracking-[0.4em] outline-none transition ${
              wrong ? 'border-red-400 ring-4 ring-red-100' : 'border-line focus:border-accent/70 focus:ring-4 focus:ring-accent/10'
            }`}
          />
        </form>

        <p className={`mt-2 h-4 text-[11.5px] font-semibold ${wrong ? 'text-red-600' : 'text-ink-soft/80'}`}>
          {wrong ? 'PIN이 달라요. 다시 입력해 주세요.' : '판매자에게 받은 4자리 PIN을 입력해 주세요.'}
        </p>

        <button type="button" onClick={onExit} className="btn-ghost mt-4">
          <Icon name="arrowLeft" className="h-3.5 w-3.5" />
          사이트로 돌아가기
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- item editor */

const emptyItem = () => ({
  title: '',
  category: '가구',
  price: '',
  originalPrice: '',
  priceNote: '',
  status: 'selling',
  description: '',
  art: 'box',
  artCount: 2,
  images: [],
  pickupStart: null,
  pickupEnd: null,
})

function ItemEditor({ item, settings, onSave, onClose, onDelete }) {
  const [form, setForm] = useState(() => (item ? { ...item, imagesText: (item.images || []).join('\n') } : { ...emptyItem(), imagesText: '' }))
  const [pickupMode, setPickupMode] = useState(item?.pickupStart ? 'custom' : 'default')
  const [error, setError] = useState('')

  const set = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const submit = () => {
    const title = form.title.trim()
    if (!title) {
      setError('물건 이름을 입력해 주세요.')
      return
    }
    if (form.price !== '' && (Number(form.price) < 0 || Number.isNaN(Number(form.price)))) {
      setError('가격을 0 이상의 숫자로 입력해 주세요.')
      return
    }
    const images = form.imagesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)

    const start = pickupMode === 'custom' ? form.pickupStart || settings.pickupStart || null : null
    const end = pickupMode === 'custom' ? form.pickupEnd || settings.pickupEnd || null : null
    if (start && end && end < start) {
      setError('픽업 마감일이 시작일보다 빠를 수 없어요.')
      return
    }

    onSave({
      ...(item || {}),
      title,
      category: form.category.trim() || '기타',
      price: form.price === '' ? null : Number(form.price),
      priceNote: (form.priceNote || '').trim(),
      originalPrice: form.originalPrice === '' ? null : Number(form.originalPrice),
      status: form.status,
      description: form.description.trim(),
      art: form.art,
      artCount: Number(form.artCount),
      images,
      pickupStart: start,
      pickupEnd: end,
    })
  }

  const previewVariants = Array.from({ length: Math.min(4, Math.max(1, Number(form.artCount) || 1)) }, (_, i) => i)

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div className="anim-fade absolute inset-0 bg-ink/45 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div className="anim-sheet relative z-10 flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white sm:anim-rise sm:max-h-[90vh] sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <h2 className="text-[15px] font-extrabold">{item ? '물건 수정' : '물건 추가'}</h2>
            <p className="text-[11px] text-ink-soft">{item ? itemNo(item) : '새 물건'}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-ink-soft hover:bg-paper-2 hover:text-ink"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
            <Field label="물건 이름">
              <input
                value={form.title}
                onChange={(event) => set({ title: event.target.value })}
                placeholder="예) 원목 6인 식탁 + 의자 6개"
                className="input"
              />
            </Field>
            <Field label="카테고리">
              <input value={form.category} onChange={(event) => set({ category: event.target.value })} className="input" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field label="판매가 ($)" hint="비워두면 ‘가격 문의’로 표시됩니다.">
              <input
                value={form.price ?? ''}
                onChange={(event) => set({ price: event.target.value.replace(/[^0-9]/g, '') })}
                inputMode="numeric"
                placeholder="미정"
                className="input"
              />
            </Field>
            <Field label="정가 ($)" hint="비워두면 취소선·할인율이 표시되지 않습니다.">
              <input
                value={form.originalPrice ?? ''}
                onChange={(event) => set({ originalPrice: event.target.value.replace(/[^0-9]/g, '') })}
                inputMode="numeric"
                placeholder="1400"
                className="input"
              />
            </Field>
          </div>

          <Field label="가격 메모 (선택)" hint="가격이 미정일 때 함께 보여줄 참고 문구 · 예) 참고 시세 $13,500">
            <input
              value={form.priceNote ?? ''}
              onChange={(event) => set({ priceNote: event.target.value })}
              placeholder="참고 시세 $13,500"
              className="input"
            />
          </Field>

          <Field label="판매 상태">
            <Segmented
              value={form.status}
              onChange={(status) => set({ status })}
              options={[
                { value: 'selling', label: '판매중' },
                { value: 'reserved', label: '예약중' },
                { value: 'sold', label: '판매완료' },
              ]}
            />
          </Field>

          <Field label="상세 설명">
            <textarea
              value={form.description}
              onChange={(event) => set({ description: event.target.value })}
              rows={4}
              placeholder="구매 시기, 상태, 크기, 함께 드리는 구성 등을 적어 주세요."
              className="input resize-y leading-relaxed"
            />
          </Field>

          <div className="rounded-xl border border-line bg-paper/50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="label mb-0">픽업 기간</span>
              <span className="text-[11px] text-ink-soft">
                기본값 {shortDate(settings.pickupStart)}~{shortDate(settings.pickupEnd)}
              </span>
            </div>
            <Segmented
              className="mt-2"
              value={pickupMode}
              onChange={(mode) => {
                setPickupMode(mode)
                if (mode === 'custom' && !form.pickupStart) {
                  set({ pickupStart: settings.pickupStart, pickupEnd: settings.pickupEnd })
                }
              }}
              options={[
                { value: 'default', label: '기본 기간 사용' },
                { value: 'custom', label: '직접 지정' },
              ]}
            />
            {pickupMode === 'custom' ? (
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={form.pickupStart || ''}
                  onChange={(event) => set({ pickupStart: event.target.value })}
                  className="input py-2"
                />
                <input
                  type="date"
                  value={form.pickupEnd || ''}
                  onChange={(event) => set({ pickupEnd: event.target.value })}
                  className="input py-2"
                />
              </div>
            ) : null}
          </div>

          <div className="rounded-xl border border-line bg-paper/50 p-3">
            <span className="label">사진 (일러스트 / URL)</span>
            <div className="grid grid-cols-2 gap-2">
              <select value={form.art} onChange={(event) => set({ art: event.target.value })} className="input py-2">
                {SCENES.map((scene) => (
                  <option key={scene} value={scene}>
                    {sceneLabel[scene] || scene}
                  </option>
                ))}
              </select>
              <select
                value={form.artCount}
                onChange={(event) => set({ artCount: Number(event.target.value) })}
                className="input py-2"
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    일러스트 {n}장
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-2 flex gap-1.5">
              {previewVariants.map((variant) => (
                <div key={variant} className="h-12 w-16 overflow-hidden rounded-lg border border-line">
                  <ItemArt art={form.art} variant={variant} className="h-full w-full" />
                </div>
              ))}
              {form.imagesText
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean)
                .slice(0, 4)
                .map((src) => (
                  <div key={src} className="h-12 w-16 overflow-hidden rounded-lg border border-line bg-paper-2">
                    <img src={src} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
            </div>

            <textarea
              value={form.imagesText}
              onChange={(event) => set({ imagesText: event.target.value })}
              rows={2}
              placeholder="사진 URL을 한 줄에 하나씩 (선택)"
              className="input mt-2 resize-y py-2 text-[12px]"
            />
          </div>

          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-[12px] font-semibold text-red-600">{error}</p>
          ) : null}
        </div>

        <div className="flex items-center gap-2 border-t border-line px-4 py-3 safe-bottom">
          {item ? (
            <button type="button" onClick={() => onDelete(item)} className="btn-soft text-red-600">
              <Icon name="trash" className="h-3.5 w-3.5" />
              삭제
            </button>
          ) : null}
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={onClose} className="btn-soft">
              취소
            </button>
            <button type="button" onClick={submit} className="btn-primary px-5">
              저장
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------- rows */

function ItemRow({ item, settings, onStatus, onEdit, onDelete }) {
  const badge = itemBadge(item, settings)
  return (
    <div className="card flex items-center gap-2.5 p-2">
      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-paper-2">
        <ItemArt art={item.art} variant={0} className="h-full w-full" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 text-[10px] font-semibold text-ink-soft">
          <span className="font-mono">{itemNo(item)}</span>
          <span className="text-ink-soft/40">·</span>
          <span className="truncate">{item.category}</span>
        </p>
        <p className="truncate text-[13px] font-bold leading-snug">{item.title}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-soft">
          <span className="font-extrabold text-ink">{priceLabel(item) === '가격 문의' ? '가격 미정' : priceLabel(item)}</span>
          {badge ? (
            <span className="inline-flex items-center gap-0.5">
              <Icon name="package" className="h-3 w-3" />
              {badge}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-0.5">
            <Icon name="eye" className="h-3 w-3" />
            {item.views ?? 0}
          </span>
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <select
          value={item.status}
          onChange={(event) => onStatus(item.id, event.target.value)}
          className={`cursor-pointer rounded-lg border px-1.5 py-1 text-[11px] font-bold outline-none ${
            STATUS[item.status]?.chip || ''
          }`}
        >
          <option value="selling">판매중</option>
          <option value="reserved">예약중</option>
          <option value="sold">판매완료</option>
        </select>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onEdit(item)}
            aria-label="수정"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-line text-ink-soft hover:bg-paper-2 hover:text-ink"
          >
            <Icon name="pencil" className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(item)}
            aria-label="삭제"
            className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-line text-ink-soft hover:bg-red-50 hover:text-red-600"
          >
            <Icon name="trash" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- settings */

function SettingsForm({ settings, onSave }) {
  const [form, setForm] = useState(() => ({ ...DEFAULT_SETTINGS, ...settings }))
  const dirty = useMemo(() => JSON.stringify(form) !== JSON.stringify({ ...DEFAULT_SETTINGS, ...settings }), [form, settings])
  const set = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  return (
    <div className="space-y-4">
      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">사이트 소개</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="타이틀">
            <input value={form.title} onChange={(event) => set({ title: event.target.value })} className="input" />
          </Field>
          <Field label="부제">
            <input value={form.subtitle} onChange={(event) => set({ subtitle: event.target.value })} className="input" />
          </Field>
        </div>
        <Field label="소개 문구" className="mt-3">
          <textarea
            value={form.intro}
            onChange={(event) => set({ intro: event.target.value })}
            rows={3}
            className="input resize-y leading-relaxed"
          />
        </Field>
      </section>

      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">픽업 안내</h3>
        <p className="mt-0.5 text-[11.5px] text-ink-soft">
          여기서 픽업 기간을 바꾸면 상단 공지와 모든 매물 뱃지에 반영됩니다. (개별 매물에서 직접 지정한 기간은 그대로 유지)
        </p>
        <Field label="픽업 지역" className="mt-3">
          <input
            value={form.pickupArea}
            onChange={(event) => set({ pickupArea: event.target.value })}
            placeholder="Vienna / Tysons, VA (22182)"
            className="input"
          />
        </Field>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="일반 매물 픽업 시작">
            <input
              type="date"
              value={form.pickupStart || ''}
              onChange={(event) => set({ pickupStart: event.target.value })}
              className="input"
            />
          </Field>
          <Field label="일반 매물 픽업 마감">
            <input
              type="date"
              value={form.pickupEnd || ''}
              onChange={(event) => set({ pickupEnd: event.target.value })}
              className="input"
            />
          </Field>
          <Field label="대형 가구 픽업 시작" hint="비워두면 상단에 표시되지 않습니다.">
            <input
              type="date"
              value={form.largePickupStart || ''}
              onChange={(event) => set({ largePickupStart: event.target.value })}
              className="input"
            />
          </Field>
          <Field label="대형 가구 픽업 마감">
            <input
              type="date"
              value={form.largePickupEnd || ''}
              onChange={(event) => set({ largePickupEnd: event.target.value })}
              className="input"
            />
          </Field>
        </div>

        <div className="mt-3 flex flex-wrap gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-ink">
            <input
              type="checkbox"
              checked={!!form.pickupOnly}
              onChange={(event) => set({ pickupOnly: event.target.checked })}
              className="h-4 w-4 accent-[#C2683F]"
            />
            직접 픽업만 안내 (No delivery)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-ink">
            <input
              type="checkbox"
              checked={!!form.smokeFree}
              onChange={(event) => set({ smokeFree: event.target.checked })}
              className="h-4 w-4 accent-[#C2683F]"
            />
            비흡연 · 반려동물 없음 표시
          </label>
        </div>
      </section>

      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">문의 · 결제</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field
            label="카카오톡 1:1 오픈채팅 URL"
            hint="예) https://open.kakao.com/o/xxxxxxx — 비워두면 ‘링크 준비 중’ 안내가 표시됩니다."
          >
            <input
              value={form.kakaoUrl}
              onChange={(event) => set({ kakaoUrl: event.target.value.trim() })}
              placeholder="https://open.kakao.com/o/"
              className="input"
            />
          </Field>
          <Field label="이메일">
            <input
              value={form.contactEmail}
              onChange={(event) => set({ contactEmail: event.target.value.trim() })}
              className="input"
            />
          </Field>
        </div>
        <Field label="결제 수단" className="mt-3">
          <input
            value={form.paymentMethods}
            onChange={(event) => set({ paymentMethods: event.target.value })}
            placeholder="Zelle / Venmo"
            className="input"
          />
        </Field>
      </section>

      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">보안</h3>
        <Field label="관리자 PIN (숫자 4자리)" className="mt-3 max-w-[180px]">
          <input
            value={form.pin}
            onChange={(event) => set({ pin: event.target.value.replace(/[^0-9]/g, '').slice(0, 4) })}
            inputMode="numeric"
            placeholder="••••"
            className="input text-center tracking-[0.3em]"
          />
          <p className="mt-1.5 text-[11px] font-semibold text-ink-soft/80">
            로그인은 서버의 관리자 PIN으로 검증됩니다. 이 칸은 서버 없이 로컬로만 열 때 쓰는 예비 PIN입니다.
          </p>
        </Field>
      </section>

      <div className="sticky bottom-4 z-10 flex items-center gap-2 rounded-2xl border border-line bg-white/95 p-2.5 shadow-lg backdrop-blur">
        <p className="pl-1 text-[11.5px] font-semibold text-ink-soft">
          {dirty ? '저장하지 않은 변경이 있어요' : '모든 변경이 저장되었습니다'}
        </p>
        <button type="button" onClick={() => onSave(form)} disabled={!dirty} className="btn-primary ml-auto">
          <Icon name="check" className="h-3.5 w-3.5" />
          저장
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------- data */

function DataPanel({ data, onReplace, notify }) {
  const fileRef = useRef(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const bytes = storageBytes()

  const exportJson = () => {
    downloadJson(data, `moving-sale-${new Date().toISOString().slice(0, 10)}.json`)
    notify('JSON 파일을 내려받았어요')
  }

  const importFile = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const parsed = await readJsonFile(file)
      onReplace(parsed)
      notify(`${parsed.items.length}개 매물을 불러왔어요`)
    } catch {
      notify('JSON 파일을 읽지 못했어요')
    } finally {
      event.target.value = ''
    }
  }

  return (
    <div className="space-y-4">
      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">JSON 내보내기</h3>
        <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
          지금 화면의 매물·설정 전체를 파일로 저장합니다. 백업용으로, 또는 다른 기기로 옮길 때 사용하세요.
        </p>
        <button type="button" onClick={exportJson} className="btn-primary mt-3">
          <Icon name="download" className="h-3.5 w-3.5" />
          JSON 내려받기
        </button>
      </section>

      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">JSON 불러오기</h3>
        <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
          내려받은 파일을 그대로 올리면 그 상태로 복원됩니다. 현재 내용은 덮어써집니다.
        </p>
        <input ref={fileRef} type="file" accept="application/json,.json" onChange={importFile} className="hidden" />
        <button type="button" onClick={() => fileRef.current?.click()} className="btn-soft mt-3">
          <Icon name="upload" className="h-3.5 w-3.5" />
          파일 선택
        </button>
      </section>

      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">샘플 데이터로 초기화</h3>
        <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">
          처음 만든 8개 매물과 기본 설정으로 되돌립니다.
        </p>
        <button type="button" onClick={() => setConfirmReset(true)} className="btn-soft mt-3 text-red-600">
          <Icon name="trash" className="h-3.5 w-3.5" />
          초기화
        </button>
        <Confirm
          open={confirmReset}
          danger
          title="샘플 데이터로 초기화할까요?"
          message="지금까지 수정한 매물과 설정이 모두 사라지고 처음 상태로 돌아갑니다."
          confirmLabel="초기화"
          onClose={() => setConfirmReset(false)}
          onConfirm={() => {
            clearSaved()
            onReplace(seedData())
            setConfirmReset(false)
            notify('샘플 데이터로 초기화했어요')
          }}
        />
      </section>

      <section className="card p-4">
        <h3 className="text-[13.5px] font-extrabold">저장 정보</h3>
        <dl className="mt-2 grid gap-1.5 text-[11.5px]">
          <div className="flex justify-between gap-2">
            <dt className="text-ink-soft">저장 위치</dt>
            <dd className="font-semibold">이 브라우저 localStorage</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-ink-soft">사용량</dt>
            <dd className="font-semibold">{(bytes / 1024).toFixed(1)} KB</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-ink-soft">매물 수</dt>
            <dd className="font-semibold">{data.items.length}개</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-ink-soft">마지막 저장</dt>
            <dd className="font-semibold">
              {data.updatedAt ? new Date(data.updatedAt).toLocaleString('ko-KR') : '-'}
            </dd>
          </div>
        </dl>
        <p className="mt-3 rounded-lg bg-paper px-3 py-2 text-[11px] leading-relaxed text-ink-soft">
          매물 정보는 이 브라우저에 저장되고, 예약·대기·일괄 양도 신청은 서버(Redis)에 저장되어 모든 방문자에게
          같은 상태로 보입니다.
        </p>
      </section>
    </div>
  )
}

/* --------------------------------------------------------------- requests */

const timeText = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function RequestsPanel({ data, shared, sharedOn, onAction, onRefresh, notify }) {
  const [confirm, setConfirm] = useState(null)
  const [busyId, setBusyId] = useState('')

  const rows = useMemo(() => {
    const map = shared?.items || {}
    return Object.entries(map)
      .map(([id, row]) => ({ id, row, item: data.items.find((entry) => entry.id === id) }))
      .filter(({ row }) => row && (row.status !== 'available' || (row.waitlist || []).length > 0))
      .sort((a, b) => (a.item?.no ?? 999) - (b.item?.no ?? 999))
  }, [shared, data.items])

  const bulk = useMemo(
    () => (shared?.bulkRequests || []).filter((row) => row.status !== 'done'),
    [shared],
  )

  const run = async (key, action, payload) => {
    setBusyId(key)
    const result = await onAction(action, payload)
    setBusyId('')
    if (result?.ok) notify?.('처리했어요')
    return result
  }

  if (!sharedOn) {
    return (
      <section className="mt-4">
        <h2 className="text-[17px] font-extrabold tracking-tight">예약 · 대기 · 일괄 양도</h2>
        <p className="mt-3 rounded-xl border border-dashed border-line bg-white/70 px-4 py-6 text-center text-[12.5px] leading-relaxed text-ink-soft">
          실시간 저장소가 연결되지 않아 예약·대기 신청을 받을 수 없어요.
          <br />
          `/api/state`와 Redis 연결을 확인해 주세요. (이 브라우저에서는 로컬 데이터만 사용합니다)
        </p>
      </section>
    )
  }

  const reserved = rows.filter(({ row }) => row.status === 'reserved').length
  const waiting = rows.reduce((sum, { row }) => sum + (row.waitlist?.length || 0), 0)

  return (
    <section className="mt-4 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-[17px] font-extrabold tracking-tight">예약 · 대기 · 일괄 양도</h2>
          <p className="mt-0.5 text-[11.5px] text-ink-soft">
            예약중 {reserved} · 대기 {waiting}명 · 일괄 양도 신청 {bulk.length}건
          </p>
        </div>
        <button type="button" onClick={() => onRefresh?.()} className="btn-soft">
          <Icon name="database" className="h-3.5 w-3.5" />
          새로고침
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line bg-white/70 px-4 py-8 text-center text-[12.5px] text-ink-soft">
          아직 예약·대기 신청이 없어요.
        </p>
      ) : (
        <div className="space-y-2">
          {rows.map(({ id, row, item }) => (
            <div key={id} className="card p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-[10px] font-semibold text-ink-soft">
                    <span className="font-mono">{item ? itemNo(item) : id}</span>
                    <span className="text-ink-soft/40">·</span>
                    <span className="truncate">{item?.category || ''}</span>
                  </p>
                  <p className="truncate text-[13px] font-bold leading-snug">{item?.title || id}</p>
                </div>
                <span
                  className={`shrink-0 rounded-lg border px-2 py-1 text-[11px] font-bold ${STATUS[item?.status]?.chip || ''}`}
                >
                  {row.status === 'reserved' ? '예약중' : row.status === 'sold' ? '판매완료' : '판매중'}
                </span>
              </div>

              {row.reservation ? (
                <div className="mt-2 rounded-lg bg-reserve-soft/60 px-2.5 py-2">
                  <p className="text-[10.5px] font-bold uppercase tracking-wide text-reserve">예약자</p>
                  <p className="mt-0.5 text-[12.5px] font-bold text-ink">
                    {row.reservation.name}
                    <span className="ml-1.5 font-semibold text-ink-soft">{row.reservation.contact}</span>
                  </p>
                  {row.reservation.note ? (
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">{row.reservation.note}</p>
                  ) : null}
                  <p className="mt-0.5 text-[10.5px] text-ink-soft/80">{timeText(row.reservation.createdAt)}</p>
                </div>
              ) : null}

              {row.waitlist?.length ? (
                <div className="mt-2 rounded-lg bg-paper px-2.5 py-2">
                  <p className="text-[10.5px] font-bold uppercase tracking-wide text-ink-soft">
                    대기 {row.waitlist.length}명
                  </p>
                  <ol className="mt-1 space-y-1">
                    {row.waitlist.map((person, index) => (
                      <li key={`${person.contact}-${index}`} className="text-[11.5px] leading-snug text-ink">
                        <span className="font-bold text-ink-soft">{index + 1}.</span>{' '}
                        <span className="font-semibold">{person.name}</span>{' '}
                        <span className="text-ink-soft">{person.contact}</span>
                        {person.note ? <span className="text-ink-soft/80"> · {person.note}</span> : null}
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div className="mt-2 flex flex-wrap gap-1.5">
                {row.status === 'reserved' ? (
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => run(id, 'promote_waitlist', { itemId: id })}
                    className="btn-soft py-1.5 text-[11.5px]"
                  >
                    <Icon name="right" className="h-3.5 w-3.5" />
                    {row.waitlist?.length ? '불발 → 다음 대기자' : '예약 취소 (판매중으로)'}
                  </button>
                ) : null}
                {row.reservation ? (
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => run(id, 'cancel_reservation', { itemId: id })}
                    className="btn-soft py-1.5 text-[11.5px]"
                  >
                    예약 취소
                  </button>
                ) : null}
                {row.status !== 'sold' ? (
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => run(id, 'mark_sold', { itemId: id })}
                    className="btn-soft py-1.5 text-[11.5px]"
                  >
                    <Icon name="check" className="h-3.5 w-3.5" />
                    판매 완료
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => run(id, 'reopen', { itemId: id })}
                    className="btn-soft py-1.5 text-[11.5px]"
                  >
                    다시 판매중
                  </button>
                )}
                <button
                  type="button"
                  disabled={busyId === id}
                  onClick={() => setConfirm({ action: 'reset_item', itemId: id, title: item?.title || id })}
                  className="btn-soft py-1.5 text-[11.5px] text-red-600"
                >
                  <Icon name="trash" className="h-3.5 w-3.5" />
                  신청 기록 삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div>
        <h3 className="text-[14px] font-extrabold tracking-tight">일괄 양도 신청 ({bulk.length})</h3>
        <p className="mt-0.5 text-[11.5px] text-ink-soft">~12/15 일괄 양도 우선 · 이후 개별 확정</p>
        {bulk.length === 0 ? (
          <p className="mt-2 rounded-xl border border-dashed border-line bg-white/70 px-4 py-6 text-center text-[12px] text-ink-soft">
            아직 일괄 양도 신청이 없어요.
          </p>
        ) : (
          <div className="mt-2 space-y-2">
            {bulk.map((row) => (
              <div key={row.id} className="card p-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span
                      className={`inline-flex rounded-md px-1.5 py-0.5 text-[10.5px] font-bold ${
                        row.type === 'with_car'
                          ? 'bg-accent-soft text-accent'
                          : 'bg-sell-soft text-sell'
                      }`}
                    >
                      {row.type === 'with_car' ? '차량 포함 전체' : '살림 전체 (차량 제외)'}
                    </span>
                    <p className="mt-1 text-[13px] font-bold text-ink">
                      {row.name}
                      <span className="ml-1.5 font-semibold text-ink-soft">{row.contact}</span>
                    </p>
                    {row.note ? (
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-soft">{row.note}</p>
                    ) : null}
                    <p className="mt-0.5 text-[10.5px] text-ink-soft/80">{timeText(row.createdAt)}</p>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    <button
                      type="button"
                      disabled={busyId === row.id}
                      onClick={() => run(row.id, 'complete_bulk', { id: row.id })}
                      className="btn-soft py-1.5 text-[11.5px]"
                    >
                      완료 처리
                    </button>
                    <button
                      type="button"
                      disabled={busyId === row.id}
                      onClick={() => setConfirm({ action: 'remove_bulk', id: row.id, title: `${row.name} 신청` })}
                      className="btn-soft py-1.5 text-[11.5px] text-red-600"
                    >
                      <Icon name="trash" className="h-3.5 w-3.5" />
                      삭제
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Confirm
        open={!!confirm}
        danger
        title="정말 지울까요?"
        message={confirm ? `“${confirm.title}” 의 신청 기록을 서버에서 지웁니다. 되돌릴 수 없어요.` : ''}
        confirmLabel="삭제"
        onClose={() => setConfirm(null)}
        onConfirm={async () => {
          if (!confirm) return
          if (confirm.action === 'remove_bulk') await run(confirm.id, 'remove_bulk', { id: confirm.id })
          else await run(confirm.itemId, 'reset_item', { itemId: confirm.itemId })
          setConfirm(null)
        }}
      />
    </section>
  )
}

/* ------------------------------------------------------------------ admin */

export default function AdminPage({
  data,
  update,
  notify,
  onExit,
  shared,
  sharedOn,
  adminAction,
  refreshShared,
  verifyPin,
  unlockAdmin,
  lockAdmin,
}) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1')
  const [tab, setTab] = useState('items')
  const [editing, setEditing] = useState(null) // null | 'new' | item
  const [deleting, setDeleting] = useState(null)

  const { items, settings } = data

  const counts = useMemo(
    () => ({
      selling: items.filter((item) => item.status === 'selling').length,
      reserved: items.filter((item) => item.status === 'reserved').length,
      sold: items.filter((item) => item.status === 'sold').length,
    }),
    [items],
  )

  const sorted = useMemo(
    () => [...items].sort((a, b) => a.no - b.no),
    [items],
  )

  // pull contacts as soon as the admin view is open
  useEffect(() => {
    if (authed && sharedOn) refreshShared?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed, sharedOn])

  const unlock = (pin) => {
    sessionStorage.setItem(SESSION_KEY, '1')
    unlockAdmin?.(pin)
    setAuthed(true)
  }

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    lockAdmin?.()
    setAuthed(false)
  }

  const requestCount = useMemo(() => {
    const map = shared?.items || {}
    const reserved = Object.values(map).filter((row) => row.status === 'reserved').length
    const waiting = Object.values(map).reduce((sum, row) => sum + (row.waitlist?.length || 0), 0)
    const bulk = (shared?.bulkRequests || []).filter((row) => row.status !== 'done').length
    return reserved + waiting + bulk
  }, [shared])

  const saveItem = (item) => {
    update((prev) => {
      const exists = prev.items.some((row) => row.id === item.id)
      if (exists) {
        return {
          ...prev,
          updatedAt: new Date().toISOString(),
          items: prev.items.map((row) => (row.id === item.id ? { ...row, ...item } : row)),
        }
      }
      const nextNo = prev.items.reduce((max, row) => Math.max(max, Number(row.no) || 0), 0) + 1
      const created = {
        ...item,
        id: `itm_${Date.now()}`,
        no: nextNo,
        views: 0,
        createdAt: new Date().toISOString().slice(0, 10),
      }
      return { ...prev, updatedAt: new Date().toISOString(), items: [...prev.items, created] }
    })
    setEditing(null)
    notify('저장했어요')
  }

  const changeStatus = async (id, status) => {
    if (sharedOn) {
      const row = shared?.items?.[id]
      if (status === 'sold') {
        const result = await adminAction?.('mark_sold', { itemId: id })
        if (result?.ok) notify('판매완료로 바꿨어요')
        return
      }
      if (status === 'selling') {
        if (row?.reservation || row?.waitlist?.length) {
          notify('예약·대기 정리는 예약 탭에서 해주세요')
          return
        }
        return
      }
      if (status === 'reserved') {
        notify('예약은 방문자가 [예약하기]로 신청해요')
      }
      return
    }
    update((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      items: prev.items.map((row) => (row.id === id ? { ...row, status } : row)),
    }))
  }

  const removeItem = (id) => {
    update((prev) => {
      // Remember a deleted seed listing so a later seed update never re-adds it.
      const removedSeedIds = seedItems.some((item) => item.id === id)
        ? [...new Set([...(prev.removedSeedIds || []), id])]
        : prev.removedSeedIds
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        removedSeedIds,
        items: prev.items.filter((row) => row.id !== id),
      }
    })
    setDeleting(null)
    setEditing(null)
    notify('삭제했어요')
  }

  const saveSettings = (next) => {
    update((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      settings: { ...prev.settings, ...next },
    }))
    notify('설정을 저장했어요')
  }

  const replaceData = (next) => {
    update(() => ({ ...next, updatedAt: new Date().toISOString() }))
  }

  if (!authed) {
    return (
      <PinGate
        onVerify={async (pin) => {
          const ok = await verifyPin(pin)
          if (ok) unlock(pin)
          return ok
        }}
        onExit={onExit}
      />
    )
  }

  return (
    <div className="min-h-screen bg-paper pb-16">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-ink text-white">
        <div className="wrap flex h-[60px] items-center justify-between gap-3">
          <a href="#/" className="flex items-center gap-2 text-[12.5px] font-semibold text-white/80 hover:text-white">
            <Icon name="arrowLeft" className="h-4 w-4" />
            사이트로
          </a>
          <span className="flex items-center gap-1.5 text-[13.5px] font-extrabold">
            <Icon name="settings" className="h-4 w-4" />
            관리자
          </span>
          <button
            type="button"
            onClick={logout}
            className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            잠그기
          </button>
        </div>
      </header>

      <div className="wrap">
        <nav className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto rounded-xl border border-line bg-white p-1">
          {[
            { key: 'items', label: `매물 관리 (${items.length})`, icon: 'grid' },
            {
              key: 'requests',
              label: sharedOn ? `예약 · 대기${requestCount ? ` (${requestCount})` : ''}` : '예약 · 대기',
              icon: 'clock',
            },
            { key: 'settings', label: '기본 설정', icon: 'settings' },
            { key: 'data', label: '데이터', icon: 'database' },
          ].map((entry) => (
            <button
              key={entry.key}
              type="button"
              onClick={() => setTab(entry.key)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-bold transition ${
                tab === entry.key ? 'bg-ink text-white' : 'text-ink-soft hover:bg-paper-2'
              }`}
            >
              <Icon name={entry.icon} className="h-3.5 w-3.5" />
              {entry.label}
            </button>
          ))}
        </nav>

        {tab === 'items' ? (
          <section className="mt-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-[17px] font-extrabold tracking-tight">매물 관리</h2>
                <p className="mt-0.5 text-[11.5px] text-ink-soft">
                  판매중 {counts.selling} · 예약중 {counts.reserved} · 판매완료 {counts.sold}
                </p>
              </div>
              <button type="button" onClick={() => setEditing('new')} className="btn-primary">
                <Icon name="plus" className="h-4 w-4" />
                물건 추가
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {sorted.map((item) => (
                <ItemRow
                  key={item.id}
                  item={item}
                  settings={settings}
                  onStatus={changeStatus}
                  onEdit={(row) => setEditing(row)}
                  onDelete={(row) => setDeleting(row)}
                />
              ))}
              {sorted.length === 0 ? (
                <p className="rounded-xl border border-dashed border-line bg-white/60 px-4 py-10 text-center text-[12.5px] text-ink-soft">
                  아직 매물이 없어요. ‘물건 추가’로 첫 물건을 등록해 보세요.
                </p>
              ) : null}
            </div>

            <p className="mt-4 rounded-xl bg-white/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-ink-soft">
              상태를 바꾸면 사이트 목록에 바로 반영됩니다. 예약중·판매완료 매물은 목록 아래쪽에 모여 보여요.
              {sharedOn ? ' 예약·대기·판매완료 처리는 [예약 · 대기] 탭에서 해주세요.' : ''}
            </p>
          </section>
        ) : null}

        {tab === 'requests' ? (
          <RequestsPanel
            data={data}
            shared={shared}
            sharedOn={sharedOn}
            onAction={adminAction}
            onRefresh={refreshShared}
            notify={notify}
          />
        ) : null}

        {tab === 'settings' ? (
          <section className="mt-4">
            <h2 className="text-[17px] font-extrabold tracking-tight">기본 설정</h2>
            <p className="mb-3 mt-0.5 text-[11.5px] text-ink-soft">상단 공지, 픽업 기간, 문의 채널을 수정합니다.</p>
            <SettingsForm settings={settings} onSave={saveSettings} />
          </section>
        ) : null}

        {tab === 'data' ? (
          <section className="mt-4">
            <h2 className="text-[17px] font-extrabold tracking-tight">데이터</h2>
            <p className="mb-3 mt-0.5 text-[11.5px] text-ink-soft">백업·복원과 저장 상태를 관리합니다.</p>
            <DataPanel data={data} onReplace={replaceData} notify={notify} />
          </section>
        ) : null}
      </div>

      {editing ? (
        <ItemEditor
          item={editing === 'new' ? null : editing}
          settings={settings}
          onSave={saveItem}
          onClose={() => setEditing(null)}
          onDelete={(row) => setDeleting(row)}
        />
      ) : null}

      <Confirm
        open={!!deleting}
        danger
        title={`${deleting ? itemNo(deleting) : ''} 삭제할까요?`}
        message={`“${deleting?.title || ''}” 매물을 목록에서 지웁니다. 되돌릴 수 없어요.`}
        confirmLabel="삭제"
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && removeItem(deleting.id)}
      />
    </div>
  )
}
