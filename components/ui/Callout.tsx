import type { ReactNode } from 'react'
import { cx } from './cx'

type CalloutProps = {
  /** The sentence(s). Rendered inside a <p>, so pass inline content only. */
  children: ReactNode
  /** Usually <Button href="/makeyourquote">Get a price</Button>. */
  action?: ReactNode
  className?: string
}

/**
 * Inline CTA row inside a section (white card, text left, button right), as after "How ordering works".
 * Spacing (mt-12) goes in className.
 *
 * NOTE: the Footer already renders the big green closing CTA band ("See your price in about 2 minutes.")
 * on every page. Do not add a page-level closing band; use this callout inside the last section instead.
 */
export default function Callout({ children, action, className }: CalloutProps) {
  return (
    <div
      className={cx(
        className,
        'flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl border border-line bg-white p-5 sm:p-6',
      )}
    >
      <p className="max-w-2xl text-body">{children}</p>
      {action}
    </div>
  )
}
