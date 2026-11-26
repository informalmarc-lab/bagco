'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { cx } from './cx'

type LightboxProps = {
  /** Render nothing when false. The element that had focus when it opened gets focus back on close. */
  open: boolean
  onClose: () => void
  /** Accessible name of the dialog, e.g. "Larger photo" or the photo's name. */
  label: string
  /** Close button text. Default "Close". */
  closeLabel?: string
  /** The enlarged content, usually a sized box with next/image `fill` + object-contain. */
  children: ReactNode
  /** Extra classes for the content frame (default: h-[86vh] w-full max-w-6xl). */
  frameClassName?: string
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Full-screen photo dialog (catalog and gallery pages): dark overlay, Close button top right, Escape and backdrop click
 * close it. Focus moves to Close on open, Tab / Shift+Tab stay inside the dialog, focus returns to the opener on close,
 * and the page behind does not scroll. Client component.
 */
export default function Lightbox({ open, onClose, label, closeLabel = 'Close', children, frameClassName }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (focusable.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (opener && opener.isConnected) opener.focus()
    }
  }, [open])

  if (!open) return null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button
        ref={closeRef}
        type="button"
        className="absolute right-4 top-4 z-10 min-h-[44px] rounded-lg border border-white/25 bg-black/40 px-4 text-sm font-bold text-white hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        onClick={onClose}
      >
        {closeLabel}
      </button>
      <div className={cx('relative overflow-hidden rounded-xl border border-white/15 bg-black/30', frameClassName ?? 'h-[86vh] w-full max-w-6xl')}>
        {children}
      </div>
    </div>
  )
}
