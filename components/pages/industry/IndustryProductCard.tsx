import type { ReactNode } from 'react'
import FallbackImage from '@/components/FallbackImage'
import { ArrowLabel, CARD_BASE, CARD_LINK, Heading, SmartLink, cx } from '@/components/ui'

type IndustryProductCardProps = {
  href: string
  image: { src: string; alt: string }
  title: ReactNode
  /** Small right-aligned label next to the title, e.g. the SKU. */
  meta?: ReactNode
  description?: ReactNode
  /** Short detail lines (case count, sizes) under the description. */
  details?: ReactNode[]
  /** Price line, e.g. "From $43.40 / case". */
  price?: ReactNode
  cta: ReactNode
  headingLevel?: 2 | 3 | 4
  /** object-contain for renders that must not be cropped (custom print renders). */
  fit?: 'cover' | 'contain'
  className?: string
}

/**
 * Catalog product card for the industry pages: square white photo well, title + SKU, one or two lines of copy,
 * the price and a single arrow label. The whole card is the link (homepage card pattern). Renders an <li>.
 */
export default function IndustryProductCard({
  href,
  image,
  title,
  meta,
  description,
  details,
  price,
  cta,
  headingLevel = 3,
  fit = 'contain',
  className,
}: IndustryProductCardProps) {
  return (
    <li className={cx('reveal flex min-w-0', className)}>
      <SmartLink href={href} className={cx(CARD_BASE, CARD_LINK, 'flex w-full min-w-0 flex-col overflow-hidden')}>
        <div className="border-b border-line bg-white p-4">
          <div className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden">
            <FallbackImage
              src={image.src}
              fallbackSrc="/images/catalog/placeholder.svg"
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
              className={cx(
                fit === 'contain' ? 'object-contain' : 'object-cover',
                'transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none',
              )}
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <Heading level={headingLevel} size="step" className="min-w-0 break-words">
              {title}
            </Heading>
            {meta ? <span className="text-sm font-semibold text-muted-text">{meta}</span> : null}
          </div>
          {description ? <p className="mt-2 text-body">{description}</p> : null}
          {details && details.length ? (
            <ul className="mt-3 space-y-1 text-sm text-muted-text">
              {details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          ) : null}
          {price ? <p className="mt-3 font-bold text-brand">{price}</p> : null}
          <ArrowLabel className="mt-auto pt-5">{cta}</ArrowLabel>
        </div>
      </SmartLink>
    </li>
  )
}
