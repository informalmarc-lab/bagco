import type { ReactNode } from 'react'
import { ArrowLabel } from './ArrowLink'
import Heading from './Heading'
import ProductPhoto, { type PhotoFit, type PhotoFrame } from './ProductPhoto'
import SmartLink from './SmartLink'
import { CARD_BASE, CARD_LINK } from './Card'
import { cx } from './cx'

type ProductCardProps = {
  href: string
  /**
   * frame/fit: catalog photos and landscape artwork use { frame: 'square', fit: 'contain' } so nothing is cropped.
   * Defaults (3:5, cover) are the homepage print-option cards.
   */
  image: {
    src: string
    alt: string
    objectPosition?: string
    maxWidth?: number
    sizes?: string
    frame?: PhotoFrame
    fit?: PhotoFit
  }
  title: ReactNode
  /** card (default, 30px) or step (24px) for long product names. */
  titleSize?: 'card' | 'step'
  /** Small right-aligned text next to the title, e.g. "#25 shown" or a price line. */
  meta?: ReactNode
  description?: ReactNode
  /** Short muted lines under the description (case count, sizes). */
  details?: ReactNode[]
  /** Green semibold price line above the arrow label, e.g. "From $43.40 / case". Build it from data. */
  price?: ReactNode
  /** Arrow label at the bottom, e.g. "Price this bag". */
  cta: ReactNode
  /** Add the scroll-in .reveal animation (default true, as on the homepage). */
  reveal?: boolean
  headingLevel?: 2 | 3 | 4
  /** li (default, put it in a <ul className="grid ...">) or div. */
  as?: 'li' | 'div'
  className?: string
}

/** The homepage print-option card: photo well, title + meta, one line of copy, "Price this bag →". The whole card is the link. */
export default function ProductCard({
  href,
  image,
  title,
  titleSize = 'card',
  meta,
  description,
  details,
  price,
  cta,
  reveal = true,
  headingLevel = 3,
  as: Tag = 'li',
  className,
}: ProductCardProps) {
  return (
    <Tag className={cx(reveal && 'reveal', 'flex', className)}>
      <SmartLink href={href} className={cx(CARD_LINK, 'flex w-full flex-col overflow-hidden', CARD_BASE)}>
        <ProductPhoto
          src={image.src}
          alt={image.alt}
          maxWidth={image.maxWidth}
          objectPosition={image.objectPosition}
          sizes={image.sizes}
          frame={image.frame}
          fit={image.fit}
        />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className={cx('flex items-baseline justify-between gap-3', titleSize === 'step' && 'flex-wrap gap-y-1')}>
            <Heading level={headingLevel} size={titleSize} className={titleSize === 'step' ? 'min-w-0 break-words' : undefined}>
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
          {price ? <p className="mt-3 font-semibold text-brand">{price}</p> : null}
          <ArrowLabel className="mt-auto pt-5">{cta}</ArrowLabel>
        </div>
      </SmartLink>
    </Tag>
  )
}
