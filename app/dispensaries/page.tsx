import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FallbackImage from '@/components/FallbackImage'
import SizeLineup, { DISPENSARY_LINEUP } from '@/components/home/SizeLineup'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import {
  getCatalogOverviewPath,
  getCatalogProductsByIndustry,
  money,
} from '@/lib/catalogProducts'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildPageMetadata({
  title: 'Custom Dispensary Paper Bags',
  description:
    'Custom dispensary paper bags, printed exit bags, and branded paper bag quote support from Bag Supply Co.',
  path: '/dispensaries',
  imagePath: '/catalog/custom/2-color/CBC-22-FC2C.webp',
})

const facts = [
  { value: '4 cases', label: 'Minimum order per size' },
  { value: '1 to 3 colors', label: 'Printed on the front' },
  { value: 'Proof first', label: 'You approve the art before we print' },
  { value: 'Easy reorders', label: 'Same art and print setup every time' },
]

const printLevels: Record<string, { title: string; detail: string }> = {
  FC1C: {
    title: '1 color',
    detail: 'Your logo in one ink. The lowest cost way to put your name on every bag.',
  },
  FC2C: {
    title: '2 colors',
    detail: 'Same price as 1 color. Room for a second brand color or a bolder logo.',
  },
  FC3C: {
    title: '3 colors',
    detail: 'The fullest look for detailed artwork. Adds 25% on smaller runs.',
  },
}

const steps = [
  { title: 'Get a price', detail: 'Pick a size, quantity, and number of colors. The quote tool shows your price right away.' },
  { title: 'Send your logo', detail: 'Email whatever you have. We turn it into print-ready art and send you a digital proof.' },
  { title: 'Approve the proof', detail: 'Check the logo, license number, and warning copy. Nothing prints until you sign off.' },
  { title: 'We print and ship', detail: 'Your bags go on press in Monroe, NC and ship to your door.' },
]

const quoteDetails = [
  'Logo or artwork file',
  'Bag sizes you want',
  'Number of print colors',
  'About how many cases',
  'Ship-to ZIP code',
  'When you need them',
]

const heroRenders = [
  { src: '/catalog/custom/1-color/CBC-25-FC1C.webp', alt: 'White paper #25 bag with a sample 1-color logo' },
  { src: '/catalog/custom/2-color/CBC-25-FC2C.webp', alt: 'White paper #25 bag with a sample 2-color logo' },
  { src: '/catalog/custom/3-color/CBC-25-FC3C.webp', alt: 'White paper #25 bag with a sample 3-color logo' },
]

export default function DispensariesLandingPage() {
  const paperProducts = getCatalogProductsByIndustry('dispensary')
  const customProducts = getCatalogProductsByIndustry('custom')

  return (
    <div>
      <section className="page-hero">
        <div className="section-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="kicker">Dispensary bags</p>
            <h1 className="heading-display mt-4">Custom printed exit bags for dispensaries.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Opaque white paper bags printed with your logo, license number, and required warnings. Made in Monroe,
              North Carolina by a family that has been making bags since 1955.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/makeyourquote" className="btn-primary min-h-[54px] px-7 text-[17px]">
                Get a price
              </Link>
              <Link href="/catalog?industry=dispensary" className="btn-secondary min-h-[54px] px-7 text-[17px]">
                See stock exit bags
              </Link>
            </div>
            <p className="mt-5 text-sm text-white/75">Prices online, no sales call needed. Most quotes take 2 minutes.</p>
          </div>
          <div className="on-light rounded-2xl bg-white p-4 sm:p-6">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {heroRenders.map((render, index) => (
                <div key={render.src} className="relative aspect-[3/5] overflow-hidden">
                  <Image
                    src={render.src}
                    alt={render.alt}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 170px, 30vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 border-t border-[#E3E3DE] pt-3 text-sm text-[#3D3D39]">
              The #25 exit bag in 1, 2, and 3 colors. Sample artwork shown.
            </p>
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
        <h2 className="section-title">Three sizes cover most dispensaries.</h2>
        <p className="mt-4 max-w-2xl text-lg text-[#3D3D39]">Drawn to scale, so you can see what fits your counter.</p>
        <div className="mt-10">
          <SizeLineup lineup={DISPENSARY_LINEUP} />
        </div>
      </section>

      <section className="border-y border-[#E3E3DE] bg-white">
        <div className="section-container py-16 md:py-24">
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 className="section-title">Pick how many colors to print.</h2>
              <p className="mt-4 max-w-2xl text-lg text-[#3D3D39]">
                Choose from 24 stock inks, or match your brand color for a one-time ink charge.
              </p>
            </div>
            <Link
              href="/catalog/custom"
              className="font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4 hover:text-[#1A1A1A]"
            >
              See every custom size
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-3">
            {customProducts.map((product) => {
              const level = printLevels[product.sku] || { title: product.colorOptions[0] || 'Custom print', detail: '' }
              return (
                <li key={product.sku} className="flex">
                  <Link
                    href={getCatalogOverviewPath(product)}
                    className="group flex w-full flex-col overflow-hidden rounded-xl border border-[#E3E3DE] bg-white transition-[border-color,box-shadow] hover:border-[#1E4D2B] hover:shadow-[0_14px_34px_rgba(26,26,26,0.10)]"
                  >
                    <div className="border-b border-[#E3E3DE] px-5 py-5">
                      <div className="relative mx-auto aspect-[3/5] w-full max-w-[190px] overflow-hidden">
                        <FallbackImage
                          src={product.image}
                          fallbackSrc="/images/catalog/placeholder.svg"
                          alt={getCatalogProductAlt(product)}
                          fill
                          className="object-cover object-[64%_50%] transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                          sizes="(min-width: 640px) 30vw, 80vw"
                        />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-3xl text-[#1A1A1A]">{level.title}</h3>
                        <p className="text-sm text-[#3D3D39]">
                          from <span className="font-bold text-[#1E4D2B]">{money(product.startingPrice)}</span> a case
                        </p>
                      </div>
                      <p className="mt-2 text-[#3D3D39]">{level.detail}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 font-bold text-[#1E4D2B]">
                        See sizes and prices
                        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
                      </span>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section-container grid gap-12 py-16 md:py-24 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div>
          <h2 className="section-title">How ordering works</h2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-[#1A1A1A] pt-4">
                <span className="font-display text-5xl font-extrabold text-[#1E4D2B]" style={{ fontStretch: '78%' }}>
                  {index + 1}
                </span>
                <h3 className="mt-2 text-2xl text-[#1A1A1A]">{step.title}</h3>
                <p className="mt-2 text-[#3D3D39]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="self-start rounded-xl border border-[#E3E3DE] bg-white p-6 sm:p-7">
          <h2 className="text-2xl text-[#1A1A1A]">Have these ready for a faster quote</h2>
          <ul className="mt-5 space-y-3">
            {quoteDetails.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-[#3D3D39]">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-none text-[#1E4D2B]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10.5 8 14.5 16 5.5" />
                </svg>
                {detail}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/makeyourquote" className="btn-primary w-full">
              Get a price
            </Link>
            <a href={contactTextHref} className="btn-secondary w-full">
              Text {contactPhone}
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E3E3DE] bg-white">
        <div className="section-container grid gap-10 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="section-title">Need bags this week?</h2>
            <p className="mt-4 max-w-md text-lg text-[#3D3D39]">
              Stock exit bags ship fast. Use them now, then switch to your own printed bag when it is ready.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/catalog?industry=dispensary" className="btn-secondary">
                Browse stock exit bags
              </Link>
            </div>
            <p className="mt-8 max-w-md text-[#3D3D39]">
              Not sure what your bag has to say?{' '}
              <Link
                href="/blog/dispensary-exit-bag-requirements"
                className="font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4 hover:text-[#1A1A1A]"
              >
                Read the exit bag guide
              </Link>
              , and check your state rules.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {paperProducts.slice(0, 4).map((product) => (
              <li key={product.slug}>
                <Link
                  href={getCatalogOverviewPath(product)}
                  className="grid h-full grid-cols-[88px_1fr] items-center gap-4 rounded-xl border border-[#E3E3DE] bg-white p-3 hover:border-[#1E4D2B]"
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg bg-white">
                    <FallbackImage
                      src={product.image}
                      fallbackSrc="/images/catalog/placeholder.svg"
                      alt={getCatalogProductAlt(product)}
                      fill
                      className="object-cover"
                      sizes="88px"
                    />
                  </div>
                  <div>
                    <h3 className="font-sans text-base font-bold leading-snug tracking-normal text-[#1A1A1A]" style={{ fontStretch: '100%' }}>
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#3D3D39]">From {money(product.startingPrice)} a case</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
