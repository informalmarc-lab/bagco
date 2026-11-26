import type { ReactNode } from 'react'
import SmartLink from './SmartLink'
import { cx } from './cx'

const ARROW = 'transition-transform group-hover:translate-x-1 motion-reduce:transition-none'
const LABEL = 'inline-flex items-center gap-1.5 font-bold text-brand'

/** The green "→" that nudges right on hover of the nearest `group` parent. Text glyph, no icon library. */
export function Arrow() {
  return (
    <span aria-hidden="true" className={ARROW}>
      →
    </span>
  )
}

/**
 * "Price this bag →" as a non-link label, for use inside a card that is itself the link (the card carries `group`).
 * Pass spacing such as "mt-auto pt-5" through className.
 */
export function ArrowLabel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cx(LABEL, className)}>
      {children}
      <Arrow />
    </span>
  )
}

/** A standalone "Label →" link. */
export default function ArrowLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <SmartLink href={href} className={cx('group', LABEL, className)}>
      {children}
      <Arrow />
    </SmartLink>
  )
}
