import type { ReactNode } from 'react'
import Heading from './Heading'
import { cx } from './cx'

/** `detail` is optional: a title-only step renders no empty <p>. */
export type Step = { title: ReactNode; detail?: ReactNode }

type StepsProps = {
  steps: Step[]
  /** 3 (default) or 2 columns from md. */
  columns?: 2 | 3
  /** lg = 60px numeral (homepage), md = 48px. */
  numberSize?: 'lg' | 'md'
  /** Scroll-in .reveal animation. Default true. */
  reveal?: boolean
  headingLevel?: 3 | 4
  /** Spacing (mt-10) goes here. */
  className?: string
}

/** Numbered steps: big green numeral over a 2px ink rule ("How ordering works"). */
export default function Steps({ steps, columns = 3, numberSize = 'lg', reveal = true, headingLevel = 3, className }: StepsProps) {
  return (
    <ol className={cx(className, 'grid gap-8', columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2', 'md:gap-10')}>
      {steps.map((step, index) => (
        <li key={index} className={cx(reveal && 'reveal', 'border-t-2 border-ink pt-5')}>
          <span
            className={cx('font-display font-extrabold text-brand', numberSize === 'lg' ? 'text-6xl' : 'text-5xl')}
            style={{ fontStretch: '78%' }}
          >
            {index + 1}
          </span>
          <Heading level={headingLevel} size="step" className="mt-3">
            {step.title}
          </Heading>
          {step.detail ? <p className="mt-2 max-w-sm text-body">{step.detail}</p> : null}
        </li>
      ))}
    </ol>
  )
}
