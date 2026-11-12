import type { Metadata } from 'next'
import Link from 'next/link'
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Paper Bags by Industry',
  description:
    'Industry-specific packaging programs for pharmacies, veterinary clinics, dispensaries, smoke shops, custom bag programs, and distributors.',
  path: '/industries',
})

const segments = [
  {
    title: 'Dispensaries',
    copy: 'Opaque white paper exit bags printed with your logo, license number, and warnings.',
    href: '/dispensaries',
  },
  {
    title: 'Pharmacies',
    copy: 'Prescription bags with your pharmacy name, or stock Rx designs that ship fast.',
    href: '/industries/pharmacies',
  },
  {
    title: 'Vet clinics',
    copy: 'Medication and carryout bags, in paw print stock designs or printed with your clinic name.',
    href: '/industries/veterinary',
  },
  {
    title: 'Smoke shops',
    copy: 'Plain and printed carryout bags for the counter.',
    href: '/industries/smoke-shops',
  },
  {
    title: 'Retail stores',
    copy: 'Checkout bags for shops and storefronts.',
    href: '/industries/retail',
  },
  {
    title: 'Distributors',
    copy: 'Factory-direct wholesale pricing with blind shipping and drop shipping.',
    href: '/distributors',
  },
]

export default function IndustriesPage() {
  return (
    <div className="pb-16">
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="kicker">Industries</p>
          <h1 className="heading-display mt-4">Bags for your kind of business.</h1>
          <p className="mt-5 max-w-2xl text-lg muted-text">
            Pick your industry to see the sizes, designs, and prices most stores like yours order.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/makeyourquote" className="btn-primary">Get a price</Link>
            <Link href="/catalog" className="btn-secondary">Browse the catalog</Link>
          </div>
        </div>
      </section>

      <section className="section-container py-12 md:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map((item) => (
            <li key={item.title} className="flex">
              <Link
                href={item.href}
                className="group flex w-full flex-col rounded-xl border border-[#E3E3DE] bg-white p-6 hover:border-[#1E4D2B] hover:shadow-[0_14px_34px_rgba(26,26,26,0.08)]"
              >
                <h2 className="text-3xl text-ink">{item.title}</h2>
                <p className="mt-3 text-[#3D3D39]">{item.copy}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-bold text-[#1E4D2B]">
                  See bags
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <IndustrySolutionsSection />
    </div>
  )
}


