import Image from 'next/image'
import type { ReactNode } from 'react'
import { ArrowLabel, CARD_BASE, CARD_LINK, Heading, SmartLink, cx } from '@/components/ui'

type SkuCardProps = {
  href: string
  image: { src: string; alt: string }
  sku: string
  name: string
  /** e.g. "Common sizes: #22, #23". */
  details?: ReactNode
  /** e.g. "$43.40 - $61.20 per case". */
  price: ReactNode
  cta: string
  className?: string
}

/**
 * Catalog bag card for the SEO templates: square white photo well (object-contain, so the bag is never cropped),
 * SKU, name, optional detail line, price and an arrow label. The whole card links to the bag's catalog page.
 */
export default function SkuCard({ href, image, sku, name, details, price, cta, className }: SkuCardProps) {
  return (
    <li className={cx('flex min-w-0', className)}>
      <SmartLink href={href} className={cx(CARD_BASE, CARD_LINK, 'flex w-full min-w-0 flex-col overflow-hidden')}>
        <div className="border-b border-line bg-white p-4">
          <div className="relative mx-auto aspect-square w-full max-w-[240px]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 240px, (min-width: 640px) 40vw, 80vw"
              className="object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
          <p className="text-sm font-semibold text-muted-text">{sku}</p>
          <Heading level={3} size="step" className="mt-1 break-words">
            {name}
          </Heading>
          {details ? <p className="mt-2 text-sm text-body">{details}</p> : null}
          <p className="mt-3 font-semibold text-brand">{price}</p>
          <ArrowLabel className="mt-auto pt-5">{cta}</ArrowLabel>
        </div>
      </SmartLink>
    </li>
  )
}
