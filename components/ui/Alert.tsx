import type { ReactNode } from 'react'
import { cx } from './cx'

type AlertProps = {
  /** error = red hairline + red text (form/submit errors). notice = green hairline on tint (info, success). */
  tone?: 'error' | 'notice'
  /** Optional bold first line. */
  title?: ReactNode
  children?: ReactNode
  /**
   * ARIA role. Default: "alert" for error, "status" for notice (both announce when they appear).
   * Pass null for static boxes that are on the page from the start.
   */
  role?: 'alert' | 'status' | null
  id?: string
  className?: string
}

/**
 * Error / notice box. Token colours cannot take opacity modifiers, so the error box is red border + red text on white
 * rather than a tinted background.
 */
export default function Alert({ tone = 'error', title, children, role, id, className }: AlertProps) {
  const resolvedRole = role === undefined ? (tone === 'error' ? 'alert' : 'status') : role ?? undefined
  return (
    <div
      id={id}
      role={resolvedRole}
      className={cx(
        'rounded-button border px-4 py-3 text-sm',
        tone === 'error' ? 'border-error bg-white text-error' : 'border-brand bg-tint-brand text-ink',
        className,
      )}
    >
      {title ? <p className="font-bold">{title}</p> : null}
      {children ? <div className={cx(title ? 'mt-1' : undefined, tone === 'error' ? 'font-semibold' : 'text-body')}>{children}</div> : null}
    </div>
  )
}
