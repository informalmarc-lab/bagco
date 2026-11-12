import type { Metadata } from 'next'
import Link from 'next/link'
import { contactAddress, contactEmail, contactEmailHref, contactHours, contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'About Bag Supply Co | Paper Bags Made in Monroe, NC',
  description:
    'Bag Supply Co is a family business making and printing paper bags in Monroe, NC since 1955, for pharmacies, dispensaries, vet clinics, and shops.',
  path: '/about',
})

const facts = [
  { value: 'Since 1955', label: 'Family-made paper bags' },
  { value: 'Monroe, NC', label: 'Made and printed in the USA' },
  { value: '1 to 3 colors', label: 'Custom printed with your logo' },
  { value: '45%', label: 'Post-consumer recycled paper' },
]

const whatWeMake = [
  {
    title: 'Custom printed bags',
    copy: 'White paper bags with your logo in 1, 2, or 3 ink colors. 4-case minimum, and you approve a digital proof before anything prints.',
    href: '/catalog/custom',
    cta: 'See custom bags',
  },
  {
    title: 'Stock bags',
    copy: 'Ready-made pharmacy, veterinary, and retail designs. In-stock bags ship fast, with no printing to wait on.',
    href: '/catalog',
    cta: 'Browse the catalog',
  },
]

const whoWeServe = [
  { label: 'Dispensaries', href: '/dispensaries', copy: 'Opaque exit bags with your logo and license number.' },
  { label: 'Pharmacies', href: '/industries/pharmacies', copy: 'Prescription bags, stock or printed with your name.' },
  { label: 'Vet clinics', href: '/industries/veterinary', copy: 'Medication and carryout bags for clinics.' },
  { label: 'Smoke shops', href: '/industries/smoke-shops', copy: 'Plain and printed carryout bags.' },
  { label: 'Retail stores', href: '/industries/retail', copy: 'Checkout bags for shops and storefronts.' },
  { label: 'Distributors', href: '/distributors', copy: 'Wholesale pricing with blind and drop shipping.' },
]

const howWeWork = [
  {
    title: 'Prices up front',
    copy: 'The quote tool shows your price in about 2 minutes. No sales call needed.',
  },
  {
    title: 'A proof before printing',
    copy: 'We turn your logo into print-ready art and send a digital proof. Nothing prints until you approve it.',
  },
  {
    title: 'Easy reorders',
    copy: 'Once your bag is set up, reordering uses the same art and print setup. Net terms are available for qualified accounts.',
  },
]

export default function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="kicker">About Bag Supply Co</p>
          <h1 className="heading-display mt-4">A family making paper bags in Monroe, NC since 1955.</h1>
          <p className="mt-5 max-w-2xl text-lg muted-text">
            We make and print white paper bags for pharmacies, dispensaries, vet clinics, and shops. You buy
            factory-direct, from the people who make your bags.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/makeyourquote" className="btn-primary">Get a price</Link>
            <a href={contactTextHref} className="btn-secondary">Text {contactPhone}</a>
          </div>
        </div>
        <div className="border-t border-white/15">
          <dl className="section-container grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:gap-x-10 md:py-8">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-extrabold text-white sm:text-[1.75rem]" style={{ fontStretch: '78%' }}>
                    {fact.value}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-white/75">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-container py-16 md:py-24">
        <h2 className="section-title">What we make</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {whatWeMake.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col rounded-xl border border-[#E3E3DE] bg-white p-6 hover:border-[#1E4D2B] sm:p-8"
            >
              <h3 className="text-3xl text-[#1A1A1A]">{item.title}</h3>
              <p className="mt-3 text-lg text-[#3D3D39]">{item.copy}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-bold text-[#1E4D2B]">
                {item.cta}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-[#E3E3DE] bg-white">
        <div className="section-container py-16 md:py-24">
          <h2 className="section-title">Who we make bags for</h2>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {whoWeServe.map((item) => (
              <li key={item.href} className="border-t border-[#E3E3DE]">
                <Link href={item.href} className="group flex items-start justify-between gap-4 py-5">
                  <span>
                    <span className="block font-display text-2xl font-extrabold text-[#1A1A1A] group-hover:text-[#1E4D2B]" style={{ fontStretch: '78%' }}>
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[#3D3D39]">{item.copy}</span>
                  </span>
                  <span aria-hidden="true" className="mt-1 font-bold text-[#1E4D2B] transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-container grid gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <h2 className="section-title">How we work</h2>
          <ol className="mt-8 grid gap-8">
            {howWeWork.map((item, index) => (
              <li key={item.title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t-2 border-[#1A1A1A] pt-4">
                <span className="font-display text-5xl font-extrabold leading-none text-[#1E4D2B]" style={{ fontStretch: '78%' }}>
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-2xl text-[#1A1A1A]">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-[#3D3D39]">{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="self-start rounded-xl border border-[#E3E3DE] bg-white p-6 sm:p-7">
          <h2 className="text-2xl text-[#1A1A1A]">Find us</h2>
          <address className="mt-4 not-italic text-[#3D3D39]">
            {contactAddress.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </address>
          <p className="mt-4 text-[#3D3D39]">{contactHours.join('. ')}.</p>
          <ul className="mt-5 space-y-2 border-t border-[#E3E3DE] pt-5">
            <li>
              <a href={contactPhoneHref} className="font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4">
                Call {contactPhone}
              </a>
            </li>
            <li>
              <a href={contactEmailHref} className="break-all font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4">
                {contactEmail}
              </a>
            </li>
          </ul>
          <div className="mt-6 grid gap-3">
            <a href={contactTextHref} className="btn-primary w-full">Text {contactPhone}</a>
            <Link href="/manufacturing" className="btn-secondary w-full">How we make bags</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
