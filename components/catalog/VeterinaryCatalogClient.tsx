'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { CARD_BASE, CARD_LINK, cx, Section, SectionHeading } from '@/components/ui'

type VetImage = { src: string; name: string }

export type VetCatalogImages = {
  vb1: VetImage[]
  vb2: VetImage[]
  vb6: VetImage[]
}

function getVetImageAlt(title: string, index: number) {
  return `White paper veterinary bag, ${title}, photo ${index + 1}`
}

/** Overview page for each design (/catalog/[folder]/[sku]), where every size has its own price page. */
const OVERVIEW_HREF: Record<'vb1' | 'vb2' | 'vb6', string> = {
  vb1: '/catalog/veterinary/vb1',
  vb2: '/catalog/veterinary/vb2',
  vb6: '/catalog/veterinary/vb6',
}

const LIGHTBOX_CLOSE =
  'absolute right-4 top-4 z-10 min-h-[44px] rounded-lg border border-white/25 bg-black/40 px-4 text-sm font-bold text-white hover:bg-black/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

const VET_DESIGNS = {
  vb1: {
    title: 'VB1 Design',
    description: 'Stock veterinary bag design for common clinic workflows.',
    sizes: [
      { name: 'Pinch bottom #22', dims: '4.5" x 2.25" x 11"', qty: '3,000 per case', price: '$119.81' },
      { name: 'Flat bag #12', dims: '7" x 10"', qty: '3,000 per case', price: '$115.35' },
      { name: 'Square bottom #25', dims: '6" x 3.5" x 11"', qty: '1,000 per case', price: '$65.91' },
    ],
  },
  vb2: {
    title: 'VB2 Design',
    description: 'Stock veterinary bag design for high-frequency script handoffs.',
    sizes: [
      { name: 'Pinch bottom #22', dims: '4.5" x 2.25" x 11"', qty: '3,000 per case', price: '$119.81' },
      { name: 'Flat bag #12', dims: '7" x 10"', qty: '3,000 per case', price: '$115.35' },
      { name: 'Square bottom #25', dims: '6" x 3.5" x 11"', qty: '1,000 per case', price: '$65.91' },
    ],
  },
  vb6: {
    title: 'VB6 Design',
    description: 'Stock veterinary bag design with matching case-level options.',
    sizes: [
      { name: 'Pinch bottom #22', dims: '4.5" x 2.25" x 11"', qty: '3,000 per case', price: '$119.81' },
      { name: 'Flat bag #12', dims: '7" x 10"', qty: '3,000 per case', price: '$115.35' },
      { name: 'Square bottom #25', dims: '6" x 3.5" x 11"', qty: '1,000 per case', price: '$65.91' },
    ],
  },
}

type VeterinaryCatalogClientProps = {
  images: VetCatalogImages
}

export default function VeterinaryCatalogClient({ images }: VeterinaryCatalogClientProps) {
  const [selected, setSelected] = useState<VetImage | null>(null)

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

  const combinedCustomExamples = [...images.vb1, ...images.vb2, ...images.vb6].filter((img) => {
    const upper = img.name.toUpperCase()
    return !upper.startsWith('VB1-') && !upper.startsWith('VB2-') && !upper.startsWith('VB6-')
  })

  const renderPhoto = (img: VetImage, alt: string) => (
    <li key={img.src} className="min-w-0">
      <button
        type="button"
        onClick={() => setSelected(img)}
        aria-label={`View larger: ${alt}`}
        className={cx(CARD_BASE, CARD_LINK, 'block w-full overflow-hidden')}
      >
        <span className="relative block aspect-square bg-white">
          <Image
            src={img.src}
            alt={alt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
            sizes="(max-width: 1024px) 50vw, 280px"
          />
          <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-md bg-white px-2 py-1 text-xs font-bold text-ink">
            + Zoom
          </span>
        </span>
      </button>
    </li>
  )

  const renderSection = (design: 'vb1' | 'vb2' | 'vb6', tone: 'cream' | 'white') => {
    const info = VET_DESIGNS[design]
    const allImages = images[design]
    const stockPrefix = `${design.toUpperCase()}-`
    const stockImages = allImages.filter((img) => img.name.toUpperCase().startsWith(stockPrefix))

    return (
      <Section key={design} tone={tone} border={tone === 'white' ? 'y' : 'none'} aria-labelledby={`vet-${design}`}>
        <SectionHeading
          id={`vet-${design}`}
          title={`Veterinary ${info.title} for clinic bag reorders`}
          lede={info.description}
          action={{ href: OVERVIEW_HREF[design], label: 'See every size' }}
        />

        {stockImages.length > 0 && (
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stockImages.map((img, index) => renderPhoto(img, getVetImageAlt(info.title, index)))}
          </ul>
        )}

        <div className={cx(CARD_BASE, 'mt-8 overflow-x-auto')}>
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">{info.title}: sizes, case quantities, and price per case</caption>
            <thead>
              <tr className="border-b border-line text-xs font-bold uppercase tracking-[0.08em] text-muted-text">
                <th scope="col" className="px-5 py-3">Size</th>
                <th scope="col" className="px-5 py-3">Dimensions</th>
                <th scope="col" className="px-5 py-3">Case</th>
                <th scope="col" className="px-5 py-3 text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {info.sizes.map((size) => (
                <tr key={size.name} className="border-t border-line first:border-t-0">
                  <th scope="row" className="px-5 py-3 font-semibold text-ink">{size.name}</th>
                  <td className="px-5 py-3 text-body">{size.dims}</td>
                  <td className="px-5 py-3 text-body">{size.qty}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-right font-semibold text-brand">{size.price} / case</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    )
  }

  return (
    <>
      {renderSection('vb1', 'cream')}
      {renderSection('vb2', 'white')}
      {renderSection('vb6', 'cream')}

      {combinedCustomExamples.length > 0 && (
        <Section tone="white" border="y" aria-labelledby="vet-custom-examples">
          <SectionHeading
            id="vet-custom-examples"
            title="Custom veterinary paper bag examples for vet clinics"
            lede="Real custom production samples for veterinary clients."
          />
          {/* Photos show real client clinic names; owner to confirm permission (see .redesign-notes/catalog.md). */}
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {combinedCustomExamples.map((img, index) =>
              renderPhoto(img, `Custom printed paper veterinary bag, example ${index + 1}`),
            )}
          </ul>
        </Section>
      )}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Larger photo"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <button
            type="button"
            // eslint-disable-next-line jsx-a11y/no-autofocus
            autoFocus
            className={LIGHTBOX_CLOSE}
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
