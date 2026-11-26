import type { ReactNode } from 'react'
import Heading from './Heading'
import { cx } from './cx'

type CalloutProps = {
  /**
   * The sentence(s). Without `title` they render inside a <p> (inline content only), exactly as on the homepage.
   * With `title` they render in a <p> under the heading as well; pass `body="block"` to get a <div> for lists / several <p>.
   */
  children: ReactNode
  /** Optional short heading above the text (24px display, `Heading size="step"`). For CTA panels that had a heading + paragraph. */
  title?: ReactNode
  /** Heading level for `title`. Default 3 (callouts sit inside a section whose H2 is the SectionHeading). */
  titleLevel?: 2 | 3 | 4
  /** p (default) = inline children in a <p>. block = children in a <div>, so they may contain block elements. */
  body?: 'p' | 'block'
  /** One element, usually <Button href="/makeyourquote">Get a price</Button>. Rendered as is. */
  action?: ReactNode
  /** Two (or more) buttons. Rendered in a `flex flex-wrap gap-3` row, so pages don't wrap them by hand. */
  actions?: ReactNode
  className?: string
}

/**
 * Inline CTA row inside a section (white card, text left, button right), as after "How ordering works".
 * Spacing (mt-12) goes in className.
 *
 * NOTE: the Footer already renders the big green closing CTA band ("See your price in about 2 minutes.")
 * on every page. Do not add a page-level closing band; use this callout inside the last section instead.
 */
export default function Callout({ children, title, titleLevel = 3, body = 'p', action, actions, className }: CalloutProps) {
  const text =
    body === 'block' ? <div className="text-body">{children}</div> : <p className="text-body">{children}</p>
  return (
    <div
      className={cx(
        className,
        'flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-xl border border-line bg-white p-5 sm:p-6',
      )}
    >
      {title || body === 'block' ? (
        <div className="min-w-0 max-w-2xl">
          {title ? (
            <Heading level={titleLevel} size="step" className="mb-2">
              {title}
            </Heading>
          ) : null}
          {text}
        </div>
      ) : (
        <p className="max-w-2xl text-body">{children}</p>
      )}
      {action}
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  )
}
