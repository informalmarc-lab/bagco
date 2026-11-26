import type { ReactNode } from 'react'
import Heading from './Heading'
import TextLink from './TextLink'
import { cx } from './cx'

type SectionHeadingProps = {
  title: ReactNode
  /** One-sentence lede under the heading (18px, max-w-2xl). */
  lede?: ReactNode
  /** Underline link on the right of the heading row (bottom-aligned from md), e.g. "See every size". */
  action?: { href: string; label: ReactNode }
  level?: 2 | 3
  /** ink on light sections (default), white on dark/green bands. */
  tone?: 'ink' | 'white'
  id?: string
  className?: string
}

/**
 * Section header in the homepage pattern. With an action it renders the
 * `grid md:grid-cols-[1fr_auto]` row; with only a title it renders the bare heading.
 * Follow it with content at mt-10.
 */
export default function SectionHeading({ title, lede, action, level = 2, tone = 'ink', id, className }: SectionHeadingProps) {
  const heading = (
    <Heading level={level} size="section" tone={tone} id={id}>
      {title}
    </Heading>
  )
  const ledeEl = lede ? (
    <p className={cx('mt-4 max-w-2xl text-lg', tone === 'white' ? 'text-white/80' : 'text-body')}>{lede}</p>
  ) : null

  if (action) {
    return (
      <div className={cx('grid gap-4 md:grid-cols-[1fr_auto] md:items-end', className)}>
        <div>
          {heading}
          {ledeEl}
        </div>
        <TextLink href={action.href} tone={tone === 'white' ? 'dark' : 'light'}>
          {action.label}
        </TextLink>
      </div>
    )
  }
  if (!ledeEl && !className) return heading
  return (
    <div className={className}>
      {heading}
      {ledeEl}
    </div>
  )
}
