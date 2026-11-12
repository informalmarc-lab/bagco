import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Paper Bag Manufacturing in Monroe, NC',
  description:
    'Factory-direct paper bag manufacturing in North Carolina with predictable production and recurring supply support.',
  path: '/manufacturing',
})

const strengths = [
  { title: 'Factory-direct', copy: 'You buy from the people who make your bags, at factory pricing.' },
  { title: 'Stock and custom', copy: 'Ready-made designs that ship fast, or your own logo in 1 to 3 colors.' },
  { title: 'A proof before printing', copy: 'You approve a digital proof before a custom order goes on press.' },
  { title: 'Steady reorders', copy: 'We plan production around accounts that reorder, so your bags are there when you need them.' },
]

const photos = [
  '/catalog/pharmacy/gs/GS-22-FRONT.webp',
  '/catalog/custom/2-color/CBC-22-FC2C.webp',
  '/catalog/veterinary/vb1/VB1-22-FRONT.webp',
]

export default function ManufacturingPage() {
  return (
    <div className="pb-16">
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="kicker">How we make bags</p>
          <h1 className="heading-display mt-4">Made in Monroe, North Carolina.</h1>
          <p className="mt-5 max-w-2xl text-lg muted-text">
            A family making paper bags since 1955. We make and print them in North Carolina and sell factory-direct.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/makeyourquote" className="btn-primary">Get a price</Link>
            <Link href="/catalog" className="btn-secondary">Browse the catalog</Link>
          </div>
        </div>
      </section>

      <section className="section-container py-12 md:py-16">
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {strengths.map((item) => (
            <li key={item.title} className="border-t-2 border-[#1A1A1A] py-5">
              <h2 className="text-2xl text-ink">{item.title}</h2>
              <p className="mt-2 max-w-md text-[#3D3D39]">{item.copy}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {photos.map((src) => (
            <div key={src} className="rounded-xl border border-[#E3E3DE] bg-white p-5">
              <div className="relative mx-auto aspect-[3/5] w-full max-w-[190px] overflow-hidden">
                <Image src={src} alt="Finished paper bag example" fill sizes="190px" className="object-cover object-[64%_50%]" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}



