'use client'

import { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import FallbackImage from '@/components/FallbackImage'
import { getCatalogOverviewPath, getCatalogProductSizes, money, type CatalogProduct } from '@/lib/catalogProducts'
import { getCustomProgramContent } from '@/lib/customCatalogContent'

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
      <nav aria-label="Print options" className="section-container pt-10 md:pt-14">
        <ul className="grid gap-3 sm:grid-cols-3">
          {orderedProducts.map((product) => (
            <li key={product.sku}>
              <a
                href={`#${product.sku}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E3E3DE] bg-white px-5 py-4 hover:border-[#1E4D2B]"
              >
                <span>
                  <span className="block font-display text-2xl font-extrabold text-[#1A1A1A]" style={{ fontStretch: '78%' }}>
                    {product.colorOptions[0]?.replace(/-Color.*/i, product.colorOptions[0]?.startsWith('1') ? ' color' : ' colors') || product.name}
                  </span>
                  <span className="text-sm text-[#3D3D39]">from {money(product.startingPrice)} a case</span>
                </span>
                <span aria-hidden="true" className="text-xl font-bold text-[#1E4D2B]">↓</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {orderedProducts.map((product) => {
        const content = getCustomProgramContent(product)
        const sizeRows = getCatalogProductSizes(product)
        const gallery = images[getImageKey(product)]

        return (
          <section key={product.sku} id={product.sku} className="section-container scroll-mt-24 pt-10 md:pt-14">
            <div className="overflow-hidden rounded-2xl border border-[#E3E3DE] bg-white">
              <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
                <div className="border-b border-[#E3E3DE] p-6 lg:border-b-0 lg:border-r">
                  <div className="relative mx-auto aspect-[3/5] w-full max-w-[200px] overflow-hidden">
                    <FallbackImage
                      src={product.image}
                      fallbackSrc="/images/catalog/placeholder.svg"
                      alt={`${product.name} with sample artwork`}
                      fill
                      className="object-cover object-[64%_50%]"
                      sizes="200px"
                    />
                  </div>
                  {gallery.length > 1 && (
                    <div className="mt-5">
                      <p className="text-sm font-semibold text-[#3D3D39]">More sample bags</p>
                      <div className="mt-2 grid grid-cols-4 gap-2">
                        {gallery.slice(0, 8).map((img) => (
                          <button
                            key={img.src}
                            type="button"
                            onClick={() => setSelected(img)}
                            aria-label={`View larger: ${img.name}`}
                            className="relative aspect-square overflow-hidden rounded-md border border-[#E3E3DE] bg-white hover:border-[#1E4D2B]"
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

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
                    <div className="max-w-xl">
                      <h2 className="section-title">{product.name}</h2>
                      <p className="mt-3 text-lg text-[#1A1A1A]">{content.headline}</p>
                      <p className="mt-1 text-[#3D3D39]">{content.shortPitch}</p>
                      <p className="mt-3 text-sm text-[#3D3D39]">
                        <span className="font-bold text-[#1A1A1A]">Best for:</span> {content.bestFor}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-sm text-[#3D3D39]">from</p>
                      <p className="font-display text-4xl font-extrabold leading-none text-[#1E4D2B]" style={{ fontStretch: '78%' }}>
                        {money(product.startingPrice)}
                      </p>
                      <p className="text-sm text-[#3D3D39]">a case</p>
                    </div>
                  </div>

                  <h3 className="mt-8 text-xl text-[#1A1A1A]">Sizes and prices</h3>
                  <ul className="mt-3 divide-y divide-[#E3E3DE] border-y border-[#E3E3DE]">
                    {sizeRows.map((size) => {
                      const lowest = size.pricing.length > 0
                        ? Math.min(...size.pricing.map((row) => row.price))
                        : product.startingPrice

                      return (
                        <li key={size.slug}>
                          <Link
                            href={`${getCatalogOverviewPath(product)}/${size.slug}`}
                            className="group flex min-h-[52px] items-center justify-between gap-4 py-2.5 hover:bg-[#FAFAF7]"
                          >
                            <span className="font-semibold text-[#1A1A1A]">{size.label}</span>
                            <span className="flex flex-none items-center gap-3 whitespace-nowrap text-sm text-[#3D3D39] sm:gap-4">
                              <span>
                                <span className="hidden sm:inline">from </span>
                                <span className="font-bold text-[#1A1A1A]">{money(lowest)}</span>
                                <span className="hidden sm:inline"> a case</span>
                                <span className="sm:hidden">/case</span>
                              </span>
                              <span aria-hidden="true" className="font-bold text-[#1E4D2B] transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/makeyourquote" className="btn-primary">
                      Get a price
                    </Link>
                    <Link href={getCatalogOverviewPath(product)} className="btn-secondary">
                      Full details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-600/85 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-lg border border-white/25 bg-white/10 px-3 py-2 text-sm font-bold text-white"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
          <div className="relative h-[86vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/20 bg-black/30">
            <Image src={selected.src} alt={selected.name} fill className="object-contain" sizes="100vw" unoptimized />
          </div>
        </div>
      )}
    </>
  )
}
