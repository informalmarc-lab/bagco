import type { ReactNode } from 'react'
import { Heading, cx } from '@/components/ui'

/**
 * Readable prose pieces for the legal pages (Terms, Privacy, Returns).
 * Token classes only; no copy lives here.
 */

/** Body paragraph: body colour, relaxed leading, readable measure. */
export function LegalP({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cx('max-w-2xl text-body leading-relaxed md:text-lg', className ?? 'mt-4')}>{children}</p>
}

/** Bulleted list with green markers at the same measure as LegalP. */
export function LegalList({
  className,
  plain,
  children,
}: {
  className?: string
  /** No bullets (contact lines). */
  plain?: boolean
  children: ReactNode
}) {
  return (
    <ul
      className={cx(
        'max-w-2xl space-y-3 text-body leading-relaxed md:text-lg',
        plain ? 'list-none' : 'list-disc pl-5 marker:text-brand',
        className ?? 'mt-4',
      )}
    >
      {children}
    </ul>
  )
}

/** Numbered subsection title (e.g. "2.1 Product Availability"): ink, step size. */
export function LegalSubheading({ children }: { children: ReactNode }) {
  return (
    <Heading level={3} size="step" className="mt-8 max-w-2xl">
      {children}
    </Heading>
  )
}

/** One top-level legal section: anchor target for the contents list, H2 in the homepage display face. */
export function LegalBlock({
  id,
  title,
  className,
  children,
}: {
  id: string
  title: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <article aria-labelledby={id} className={className}>
      <Heading level={2} size="band" id={id} className="scroll-mt-28 max-w-2xl">
        {title}
      </Heading>
      {children}
    </article>
  )
}

export type TocItem = { id: string; label: string }

/** "On this page" jump list built from the page's own H2s. Sticky beside the prose from lg. */
export function LegalToc({ items, className }: { items: TocItem[]; className?: string }) {
  return (
    <nav aria-label="On this page" className={cx('rounded-xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-28', className)}>
      <p className="kicker text-muted-text">On this page</p>
      <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1 text-base sm:grid-cols-2 lg:grid-cols-1">
        {items.map((item) => (
          <li key={item.id} className="min-w-0">
            <a
              href={`#${item.id}`}
              className="block break-words rounded py-1.5 font-semibold text-body underline-offset-4 hover:text-brand hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
