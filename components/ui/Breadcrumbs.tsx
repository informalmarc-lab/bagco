import StructuredData from '@/components/seo/StructuredData'
import { toAbsoluteUrl } from '@/lib/seo/site'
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
 * Visible breadcrumb trail plus matching BreadcrumbList JSON-LD (Home is added first). The current page is the
 * last item and carries no URL, which Google allows.
 */
function buildBreadcrumbJsonLd(items: Crumb[]) {
  const trail: Crumb[] = items[0]?.href === '/' ? items : [{ label: 'Home', href: '/' }, ...items]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      ...(crumb.href && index < trail.length - 1 ? { item: toAbsoluteUrl(crumb.href) } : {}),
    })),
  }
}

export default function Breadcrumbs({ items, tone = 'hero', className }: BreadcrumbsProps) {
  const base = tone === 'hero' ? 'muted-text' : 'text-muted-text'
  const current = tone === 'hero' ? 'text-[rgb(var(--ink-rgb))]' : 'text-ink'
  const focus =
    tone === 'hero'
      ? 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
      : 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <StructuredData data={buildBreadcrumbJsonLd(items)} />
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
