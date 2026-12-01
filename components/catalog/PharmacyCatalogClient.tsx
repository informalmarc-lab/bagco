'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { PharmacyCatalogImages, PharmacyImage } from '@/lib/catalogImages'
import { CARD_BASE, CARD_LINK, cx, Section, SectionHeading } from '@/components/ui'

const PRODUCT_INFO = {
  ty: {
    title: 'Pharmacy Bags - TY Design',
    description: 'Traditional thank-you design for pharmacy operations.',
    sizes: [
      { id: '21', dims: '3.5" x 1.5" x 10"', qty: '3,000 per case', price: '$95.56' },
      { id: '22', dims: '4.5" x 2.25" x 11"', qty: '3,000 per case', price: '$119.81' },
      { id: '23', dims: '5" x 2" x 10"', qty: '3,000 per case', price: '$117.41' },
      { id: '25', dims: '6" x 3.5" x 11"', qty: '1,000 per case', price: '$65.91' },
      { id: '26', dims: '6.5" x 4" x 13.5"', qty: '1,000 per case', price: '$102.29' },
      { id: '28', dims: '8" x 5" x 16.5"', qty: '500 per case', price: '$112.10' },
      { id: '12', dims: '7" x 10"', qty: '3,000 per case', price: '$115.35' },
      { id: '14', dims: '9" x 11"', qty: '2,000 per case', price: '$99.69' },
      { id: '15', dims: '8.5" x 3.5" x 14.5"', qty: '1,000 per case', price: '$95.78' },
    ],
  },
  gs: {
    title: 'Pharmacy Bags - GS Design',
    description: 'Stock GS design with common pharmacy bag dimensions.',
    sizes: [
      { id: '21', dims: '3.5" x 1.5" x 10"', qty: '3,000 per case', price: '$95.56' },
      { id: '22', dims: '4.5" x 2.25" x 11"', qty: '3,000 per case', price: '$119.81' },
      { id: '23', dims: '5" x 2" x 10"', qty: '3,000 per case', price: '$117.42' },
      { id: '25', dims: '6" x 3.5" x 11"', qty: '1,000 per case', price: '$65.91' },
      { id: '26', dims: '6.5" x 4" x 13.5"', qty: '1,000 per case', price: '$102.29' },
      { id: '28', dims: '8" x 5" x 16.5"', qty: '500 per case', price: '$112.10' },
      { id: '12', dims: '7" x 10"', qty: '3,000 per case', price: '$115.35' },
      { id: '14', dims: '9" x 11"', qty: '2,000 per case', price: '$99.69' },
      { id: '15', dims: '8.5" x 3.5" x 14.5"', qty: '1,000 per case', price: '$95.78' },
    ],
  },
  'plastic-gs': {
    title: 'Plastic Pharmacy Bags - GS Design',
    description: 'Plastic GS alternatives for larger or specialty carryout needs.',
    sizes: [
      { id: '32', dims: '9" x 5.5" x 18"', qty: '1,000 per case', price: '$70.84' },
      { id: '35', dims: '12" x 7" x 23"', qty: '1,000 per case', price: '$90.84' },
      { id: '30', dims: '12" x 7" x 25"', qty: '500 per case', price: '$116.03' },
    ],
  },
}

type PharmacyCatalogClientProps = {
  images: PharmacyCatalogImages
}

const DESIGN_LABEL: Record<'ty' | 'gs' | 'plastic-gs', string> = {
  ty: 'TY (thank you) design',
  gs: 'GS design',
  'plastic-gs': 'GS design',
}

/** Overview page for each design (/catalog/[folder]/[sku]), where every size has its own price page. */
const OVERVIEW_HREF: Record<'ty' | 'gs' | 'plastic-gs', string> = {
  ty: '/catalog/pharmacy/ty',
  gs: '/catalog/pharmacy/gs',
  'plastic-gs': '/catalog/pharmacy/pfcgsp',
}

function getPharmacyImageAlt(type: 'ty' | 'gs' | 'plastic-gs', index: number) {
  if (type === 'plastic-gs') {
    return `White plastic pharmacy bag, ${DESIGN_LABEL[type]}, photo ${index + 1}`
  }
  return `White paper pharmacy bag, ${DESIGN_LABEL[type]}, photo ${index + 1}`
}

export default function PharmacyCatalogClient({ images }: PharmacyCatalogClientProps) {
  const [selected, setSelected] = useState<PharmacyImage | null>(null)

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

  const renderSection = (type: 'ty' | 'gs' | 'plastic-gs', tone: 'cream' | 'white') => {
    const info = PRODUCT_INFO[type]
    const list = images[type]

    return (
      <Section key={type} tone={tone} border={tone === 'white' ? 'y' : 'none'} aria-labelledby={`pharmacy-${type}`}>
        <SectionHeading
          id={`pharmacy-${type}`}
          title={`${info.title} for wholesale pharmacy ordering`}
          lede={info.description}
          action={{ href: OVERVIEW_HREF[type], label: 'See every size' }}
        />

        {list.length > 0 && (
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {list.map((img, index) => (
              <li key={img.src} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelected(img)}
                  aria-label={`View larger: ${getPharmacyImageAlt(type, index)}`}
                  className={cx(CARD_BASE, CARD_LINK, 'block w-full overflow-hidden')}
                >
                  <span className="relative block aspect-square bg-white">
                    <Image
                      src={img.src}
                      alt={getPharmacyImageAlt(type, index)}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                      sizes="(max-width: 1024px) 50vw, 280px"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 right-2 rounded-md bg-white px-2 py-1 text-xs font-bold text-ink"
                    >
                      + Zoom
                    </span>
                  </span>
                </button>
              </li>
            ))}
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
                <tr key={size.id} className="border-t border-line first:border-t-0">
                  <th scope="row" className="px-5 py-3 font-display text-xl font-extrabold text-ink" style={{ fontStretch: '78%' }}>
                    #{size.id}
                  </th>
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
      {renderSection('ty', 'cream')}
      {renderSection('gs', 'white')}
      {renderSection('plastic-gs', 'cream')}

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
