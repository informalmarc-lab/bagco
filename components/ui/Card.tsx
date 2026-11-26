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
