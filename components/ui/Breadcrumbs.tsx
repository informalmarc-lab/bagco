import SmartLink from './SmartLink'
import { cx } from './cx'

export type Crumb = { label: string; href?: string }

type BreadcrumbsProps = {
  /** First to last. The last item is the current page (no link, aria-current="page"). */
  items: Crumb[]
  /** hero = inside .page-hero (adapts to the hero's colours), light = on cream/white. */
  tone?: 'hero' | 'light'
  className?: string
}

/**
 * Visible breadcrumb trail. It emits NO BreadcrumbList JSON-LD; a page that already has breadcrumb schema keeps
 * its own StructuredData, and pages without it must not gain it here (no metadata changes in the redesign).
 */
export default function Breadcrumbs({ items, tone = 'hero', className }: BreadcrumbsProps) {
  const base = tone === 'hero' ? 'muted-text' : 'text-muted-text'
  const current = tone === 'hero' ? 'text-[rgb(var(--ink-rgb))]' : 'text-ink'
  const focus =
    tone === 'hero'
      ? 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
      : 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cx('flex flex-wrap items-center gap-x-2 gap-y-1 text-sm', base)}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${index}-${item.label}`} className="flex items-center gap-x-2">
              {isLast || !item.href ? (
                <span aria-current={isLast ? 'page' : undefined} className={cx('font-semibold', isLast && current)}>
                  {item.label}
                </span>
              ) : (
                <SmartLink href={item.href} className={cx('font-semibold underline-offset-4 hover:underline', focus)}>
                  {item.label}
                </SmartLink>
              )}
              {isLast ? null : <span aria-hidden="true">/</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
