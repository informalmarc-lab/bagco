import type { ReactNode } from 'react'
import SmartLink from './SmartLink'
import { cx } from './cx'

type CardProps = {
  /** When set, the whole card is the link: green border + soft shadow on hover, green focus outline, `group` for children. */
  href?: string
  as?: 'div' | 'li' | 'article'
  /** md = p-5 sm:p-6. none = no padding (e.g. a photo well on top). */
  padding?: 'none' | 'md'
  className?: string
  children: ReactNode
}

export const CARD_BASE = 'rounded-xl border border-line bg-white'
export const CARD_LINK =
  'group transition-[border-color,box-shadow] hover:border-brand hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none'

/**
 * Option / toggle cards (quote configurator): add to CARD_BASE-less markup as
 * cx('rounded-xl border bg-white', CARD_SELECTABLE.base, selected ? CARD_SELECTABLE.selected : CARD_SELECTABLE.idle).
 * Pair with aria-pressed / a native radio or checkbox so the state is not colour-only.
 */
export const CARD_SELECTABLE = {
  base: 'rounded-xl border bg-white transition-[border-color,box-shadow] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand motion-reduce:transition-none',
  selected: 'border-brand bg-tint-brand ring-1 ring-brand',
  idle: 'border-line hover:border-brand hover:shadow-card-hover',
} as const

/**
 * "Stretched link" card: only the title is the link (short link names on index pages), but the whole card is
 * clickable. Put CARD_STRETCHED.card on the card (with CARD_BASE) and CARD_STRETCHED.link on the title's <a>.
 * The focus ring and hover border show on the card. Other links inside the card need `relative z-10`.
 */
export const CARD_STRETCHED = {
  card: 'group relative transition-[border-color,box-shadow] hover:border-brand hover:shadow-card-hover has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand motion-reduce:transition-none',
  link: "after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:outline-none",
} as const

/** White card with a hairline border, flat at rest (homepage cards). */
export default function Card({ href, as: Tag = 'div', padding = 'md', className, children }: CardProps) {
  const classes = cx(CARD_BASE, padding === 'md' && 'p-5 sm:p-6', href && CARD_LINK, className)
  if (href) {
    const link = (
      <SmartLink href={href} className={cx(classes, Tag === 'li' && 'w-full')}>
        {children}
      </SmartLink>
    )
    return Tag === 'li' ? <li className="flex">{link}</li> : link
  }
  return <Tag className={classes}>{children}</Tag>
}
