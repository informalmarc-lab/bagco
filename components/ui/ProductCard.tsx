import type { ReactNode } from 'react'
import { ArrowLabel } from './ArrowLink'
import Heading from './Heading'
import ProductPhoto from './ProductPhoto'
import SmartLink from './SmartLink'
import { CARD_BASE, CARD_LINK } from './Card'
import { cx } from './cx'

type ProductCardProps = {
  href: string
  image: { src: string; alt: string; objectPosition?: string; maxWidth?: number; sizes?: string }
  title: ReactNode
  /** Small right-aligned text next to the title, e.g. "#25 shown" or a price line. */
  meta?: ReactNode
  description?: ReactNode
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
  meta,
  description,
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
        />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <Heading level={headingLevel} size="card">
              {title}
            </Heading>
            {meta ? <span className="text-sm font-semibold text-muted-text">{meta}</span> : null}
          </div>
          {description ? <p className="mt-2 text-body">{description}</p> : null}
          <ArrowLabel className="mt-auto pt-5">{cta}</ArrowLabel>
        </div>
      </SmartLink>
    </Tag>
  )
}
