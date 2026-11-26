'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import FallbackImage from '@/components/FallbackImage'
import { getCatalogOverviewPath, getCatalogProductSizes, money, type CatalogProduct } from '@/lib/catalogProducts'
import { getCustomProgramContent } from '@/lib/customCatalogContent'
import { Arrow, Button, CARD_BASE, CARD_LINK, cx, Heading, Section } from '@/components/ui'

type CustomImage = { src: string; name: string }

export type CustomCatalogImages = {
  '1-color': CustomImage[]
  '2-color': CustomImage[]
  '3-color': CustomImage[]
}

type CustomCatalogClientProps = {
  images: CustomCatalogImages
  products: CatalogProduct[]
}

function getImageKey(product: CatalogProduct): keyof CustomCatalogImages {
  if (product.image.includes('/1-color/')) return '1-color'
  if (product.image.includes('/2-color/')) return '2-color'
  return '3-color'
}

export default function CustomCatalogClient({ images, products }: CustomCatalogClientProps) {
  const [selected, setSelected] = useState<CustomImage | null>(null)

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }

    if (selected) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onEscape)
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', onEscape)
    }
  }, [selected])

  const orderedProducts = useMemo(
    () =>
      [...products].sort((a, b) => {
        const aRank = a.colorOptions[0] || ''
        const bRank = b.colorOptions[0] || ''
        return aRank.localeCompare(bRank)
      }),
    [products],
  )

  return (
    <>
      <Section aria-label="Custom print options">
        <nav aria-label="Print options">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {orderedProducts.map((product) => (
              <li key={product.sku} className="flex min-w-0">
                <a
                  href={`#${product.sku}`}
                  className={cx(CARD_BASE, CARD_LINK, 'flex w-full items-center justify-between gap-3 px-5 py-4')}
                >
                  <span className="min-w-0">
                    <span className="block font-display text-2xl font-extrabold text-ink" style={{ fontStretch: '78%' }}>
                      {product.colorOptions[0]?.replace(/-Color.*/i, product.colorOptions[0]?.startsWith('1') ? ' color' : ' colors') || product.name}
                    </span>
                    <span className="text-sm text-body">from {money(product.startingPrice)} a case</span>
                  </span>
                  <span aria-hidden="true" className="text-xl font-bold text-brand">↓</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 grid gap-8 md:gap-10">
          {orderedProducts.map((product, productIndex) => {
            const content = getCustomProgramContent(product)
            const sizeRows = getCatalogProductSizes(product)
            const gallery = images[getImageKey(product)]

            return (
              <article key={product.sku} id={product.sku} className={cx(CARD_BASE, 'scroll-mt-24 overflow-hidden')}>
                <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)]">
                  <div className="min-w-0 border-b border-line p-6 lg:border-b-0 lg:border-r">
                    <div className="relative mx-auto aspect-[3/5] w-full max-w-[200px] overflow-hidden">
                      <FallbackImage
                        src={product.image}
                        fallbackSrc="/images/catalog/placeholder.svg"
                        alt={`${product.name} with sample artwork`}
                        fill
                        priority={productIndex === 0}
                        className="object-cover object-[64%_50%]"
                        sizes="200px"
                      />
                    </div>
                    {gallery.length > 1 && (
                      <div className="mt-5">
                        <p className="text-sm font-semibold text-muted-text">More sample bags</p>
                        <div className="mt-2 grid grid-cols-4 gap-2">
                          {gallery.slice(0, 8).map((img) => (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setSelected(img)}
                              aria-label={`View larger: ${img.name}`}
                              className="relative aspect-square overflow-hidden rounded-md border border-line bg-white transition-colors hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                            >
                              <FallbackImage
                                src={img.src}
                                fallbackSrc="/images/catalog/placeholder.svg"
                                alt=""
                                fill
                                className="object-contain p-1"
                                sizes="64px"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 p-6 md:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
                      <div className="min-w-0 max-w-xl">
                        <Heading level={2} size="band">
                          {product.name}
                        </Heading>
                        <p className="mt-3 text-lg text-ink">{content.headline}</p>
                        <p className="mt-1 text-body">{content.shortPitch}</p>
                        <p className="mt-3 text-sm text-body">
                          <span className="font-bold text-ink">Best for:</span> {content.bestFor}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="text-sm text-body">from</p>
                        <p className="font-display text-4xl font-extrabold leading-none text-brand" style={{ fontStretch: '78%' }}>
                          {money(product.startingPrice)}
                        </p>
                        <p className="text-sm text-body">a case</p>
                      </div>
                    </div>

                    <h3 className="mt-8 text-2xl text-ink">Sizes and prices</h3>
                    <ul className="mt-3 divide-y divide-line border-y border-line">
                      {sizeRows.map((size) => {
                        const lowest = size.pricing.length > 0
                          ? Math.min(...size.pricing.map((row) => row.price))
                          : product.startingPrice

                        return (
                          <li key={size.slug}>
                            <Link
                              href={`${getCatalogOverviewPath(product)}/${size.slug}`}
                              className="group -mx-2 flex min-h-[52px] items-center justify-between gap-4 rounded-md px-2 py-2.5 hover:bg-tint focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            >
                              <span className="min-w-0 font-semibold text-ink">{size.label}</span>
                              <span className="flex flex-none items-center gap-3 whitespace-nowrap text-sm text-body sm:gap-4">
                                <span>
                                  <span className="hidden sm:inline">from </span>
                                  <span className="font-bold text-ink">{money(lowest)}</span>
                                  <span className="hidden sm:inline"> a case</span>
                                  <span className="sm:hidden">/case</span>
                                </span>
                                <span className="font-bold text-brand">
                                  <Arrow />
                                </span>
                              </span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href="/makeyourquote">Get a price</Button>
                      <Button variant="secondary" href={getCatalogOverviewPath(product)}>
                        Full details
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mt-6 text-sm text-muted-text">Sample artwork shown. Your logo, license number, and copy go in its place.</p>
      </Section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Larger view: ${selected.name}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <button
            type="button"
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            className="absolute right-4 top-4 z-10 min-h-[44px] rounded-lg border border-white/25 bg-black/40 px-4 text-sm font-bold text-white hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
          <div className="relative h-[86vh] w-full max-w-6xl overflow-hidden rounded-xl border border-white/15 bg-black/30">
            <Image src={selected.src} alt={selected.name} fill className="object-contain" sizes="100vw" unoptimized />
          </div>
        </div>
      )}
    </>
  )
}
