import type { CSSProperties, ReactNode } from 'react'
import { cx } from './cx'

export type HeadingSize = 'hero' | 'page' | 'section' | 'band' | 'card' | 'step' | 'item'
export type HeadingTone = 'ink' | 'white' | 'inherit'

type HeadingProps = {
  level?: 1 | 2 | 3 | 4
  /**
   * hero    homepage H1 (46px -> 60px -> 76px)
   * page    inner-page H1 in PageHero (40px -> 48px -> 60px). See DECISIONS.md "inner-page H1 scale".
   * section H2 on light sections (36px -> 48px)
   * band    H2 on dark bands / smaller sections (30px -> 36px)
   * card    card title (30px)
   * step    numbered-step title (24px)
   * item    big item number, e.g. "#25" (36px)
   */
  size?: HeadingSize
  /** ink = #1A1A1A, white = #FFFFFF (inline, as on the homepage), inherit = follow --ink-rgb (use inside .page-hero). */
  tone?: HeadingTone
  id?: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}

const SIZE: Record<HeadingSize, string> = {
  hero: 'font-display text-[2.9rem] font-extrabold leading-[0.94] tracking-[-0.02em] sm:text-6xl lg:text-[4.75rem]',
  page: 'font-display text-[2.5rem] font-extrabold leading-[0.96] tracking-[-0.02em] sm:text-5xl lg:text-[3.75rem]',
  section: 'font-display text-4xl font-extrabold tracking-[-0.01em] sm:text-5xl',
  band: 'font-display text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl',
  card: 'text-3xl',
  step: 'text-2xl',
  item: 'font-display text-4xl font-extrabold',
}

// The global h1-h3 rule already condenses headings; the homepage repeats it inline on the large sizes.
const INLINE_STRETCH: ReadonlySet<HeadingSize> = new Set<HeadingSize>(['hero', 'page', 'section', 'band'])

const DEFAULT_SIZE: Record<NonNullable<HeadingProps['level']>, HeadingSize> = { 1: 'page', 2: 'section', 3: 'card', 4: 'step' }

/** Headings in the homepage voice: condensed display face, weight 800. Spacing (mt-*) goes in className. */
export default function Heading({ level = 2, size, tone = 'ink', id, className, style, children }: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4'
  const resolved = size ?? DEFAULT_SIZE[level]
  const inline: CSSProperties | undefined =
    INLINE_STRETCH.has(resolved) || tone === 'white'
      ? {
          ...(INLINE_STRETCH.has(resolved) ? { fontStretch: '78%' } : null),
          ...(tone === 'white' ? { color: '#FFFFFF' } : null),
          ...style,
        }
      : style
  return (
    <Tag id={id} className={cx(SIZE[resolved], tone === 'ink' && 'text-ink', className)} style={inline}>
      {children}
    </Tag>
  )
}
