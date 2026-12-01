import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { STATUS } from '../lib/sale.js'

/* ------------------------------------------------------------------- icons */

const PATHS = {
  close: 'M6 6l12 12M18 6L6 18',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  down: 'M6 9l6 6 6-6',
  copy: 'M9 9V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3M6 9h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z',
  mail: 'M3 7l9 6 9-6M3 7h18v10H3z',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z',
  link: 'M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1',
  eye: 'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  camera: 'M4 8h3l1.5-2h7L17 8h3v11H4zM12 16a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z',
  package: 'M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9',
  pin: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  plus: 'M12 5v14M5 12h14',
  download: 'M12 4v11M8 12l4 4 4-4M4 20h16',
  upload: 'M12 20V9M8 12l4-4 4 4M4 4h16',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
  pencil: 'M4 20h4L20 8l-4-4L4 16z',
  check: 'M5 13l4 4L19 7',
  arrowLeft: 'M20 12H4M10 6l-6 6 6 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  cash: 'M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  ban: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM6 18L18 6',
  leaf: 'M20 4c-9 0-15 4-15 11 0 2 1 4 2 5 1-6 6-9 11-10-4 3-8 5-10 10 9 1 14-5 14-16z',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  settings:
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.7 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  database: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  tag: 'M20.6 12.6l-8 8L3 11V4h7l10.6 8.6zM7.5 7.5h.01',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
}

export function Icon({ name, className = 'h-4 w-4', strokeWidth = 1.9 }) {
  const d = PATHS[name]
  if (!d) return null
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}

/* ------------------------------------------------------------------ badges */

export function StatusBadge({ status, className = '' }) {
  const meta = STATUS[status] || STATUS.selling
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-[3px] text-[11px] font-bold leading-none shadow-sm ${meta.badge} ${className}`}
    >
      {meta.label}
    </span>
  )
}

export function StatusChip({ status }) {
  const meta = STATUS[status] || STATUS.selling
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold ${meta.chip}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {meta.label}
    </span>
  )
}

/* ------------------------------------------------------------------- modal */

let lockCount = 0
function lockScroll(lock) {
  if (lock) {
    lockCount += 1
    if (lockCount === 1) document.body.style.overflow = 'hidden'
  } else {
    lockCount = Math.max(0, lockCount - 1)
    if (lockCount === 0) document.body.style.overflow = ''
  }
}

export function Modal({ open, onClose, children, className = '', closeLabel = '닫기' }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', onKey)
    lockScroll(true)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <div className="anim-fade absolute inset-0 bg-ink/45 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={closeLabel}
        className={`anim-sheet relative z-10 max-h-[94vh] w-full overflow-hidden sm:anim-rise ${className}`}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}

/* ------------------------------------------------------------------- toast */

export function ToastHost({ toast }) {
  if (!toast) return null
  return createPortal(
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2">
      <div className="anim-toast flex items-center gap-2 rounded-full bg-ink/95 px-4 py-2.5 text-[13px] font-semibold text-white shadow-xl">
        <Icon name="check" className="h-4 w-4" />
        {toast.message}
      </div>
    </div>,
    document.body,
  )
}

export function useToast() {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const notify = (message) => {
    setToast({ message, id: Date.now() })
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(null), 2400)
  }

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return { toast, notify }
}

/* -------------------------------------------------------------- form bits */

export function Field({ label, hint, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      {label ? <span className="label">{label}</span> : null}
      {children}
      {hint ? <span className="mt-1 block text-[11.5px] leading-relaxed text-ink-soft/80">{hint}</span> : null}
    </label>
  )
}

export function Segmented({ value, options, onChange, className = '' }) {
  return (
    <div className={`inline-flex w-full rounded-xl border border-line bg-white p-1 ${className}`}>
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`flex-1 cursor-pointer rounded-lg px-2 py-1.5 text-[12.5px] font-semibold transition ${
              active ? 'bg-ink text-white shadow-sm' : 'text-ink-soft hover:bg-paper-2'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function Confirm({ open, title, message, confirmLabel = '확인', danger = false, onConfirm, onClose }) {
  return (
    <Modal open={open} onClose={onClose} className="max-w-sm rounded-t-3xl bg-white p-5 sm:rounded-3xl">
      <h3 className="text-[16px] font-bold">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{message}</p>
      <div className="mt-5 flex gap-2">
        <button type="button" className="btn-soft flex-1" onClick={onClose}>
          취소
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`btn flex-1 text-white ${danger ? 'bg-red-600 hover:bg-red-700' : 'bg-ink hover:bg-black'}`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}
