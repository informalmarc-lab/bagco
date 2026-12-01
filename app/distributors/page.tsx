import type { Metadata } from 'next'
import Image from 'next/image'
import DistributorRequestForm from '@/components/DistributorRequestForm'
import {
  Button,
  CARD_BASE,
  Callout,
  Eyebrow,
  Heading,
  PageHero,
  Section,
  SectionHeading,
  Steps,
  cx,
} from '@/components/ui'
import StructuredData from '@/components/seo/StructuredData'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildDistributorServiceJsonLd } from '@/lib/seo/structuredData'

export const metadata: Metadata = buildPageMetadata({
  title: 'Wholesale Bag Pricing for Distributors',
  description:
    'Wholesale bag pricing for distributors who need factory-direct supply, drop-ship support, and BagSupplyCo guidance for repeat customer orders.',
  path: '/distributors',
  imagePath: '/catalog/pharmacy/gs/GS-22-FRONT.webp',
})

const products = [
  {
    title: 'Stock White Paper Bags',
    copy: 'Pharmacy-ready white bags in core sizes with no minimums and fast replenishment.',
    note: 'Pharmacy sizes, no minimums',
  },
  {
    title: 'Stock Kraft Paper Bags',
    copy: 'Multiple kraft sizes for front-counter, clinic, and retail carryout programs.',
    note: 'Multiple sizes, no minimums',
  },
  {
    title: 'Custom-Printed Paper Bags',
    copy: 'Add logos and addresses. One-time $75 setup fee per bag size, plus $35 per extra printed side.',
    note: 'Private label ready',
  },
  {
    title: 'Generic Plastic Bags',
    copy: 'Two practical styles for customers that need an economical plastic option.',
    note: '2 styles',
  },
  {
    title: 'Dispensary Exit Bags',
    copy: 'Stock and custom printed white paper carryout bags for dispensary and smoke shop accounts.',
    note: 'Dispensary programs',
  },
  {
    title: 'Veterinary Bags',
    copy: 'Clinic-friendly bag options for medications, retail items, and take-home products.',
    note: 'Vet-focused assortments',
  },
  {
    title: 'Retail Shopping Bags',
    copy: 'Versatile shopping bags for broader wholesale programs and general retail accounts.',
    note: 'Retail-ready',
  },
] as const

const volumeOptions = [
  'Single cases for smaller distributors',
  'Mixed pallets for broader product coverage',
  'Full pallets for high-volume accounts',
  'Up to 20% savings on pallet orders',
  'Custom volume pricing available - contact us for a quote',
] as const

const pricingRows = [
  {
    product: 'Card Bag',
    size: '7 x 10',
    listPrice: '$94',
    minQty: '3,000',
    discount15: '12,000',
    discount16: '18,000',
    discount17: '24,000',
    discount18: '120,000',
    discount19: '240,000',
    discount20: '360,000+',
  },
  {
    product: 'Rx Bag',
    size: '3.5 x 1.5 x 10',
    listPrice: '$78',
    minQty: '3,000',
    discount15: '12,000',
    discount16: '18,000',
    discount17: '24,000',
    discount18: '120,000',
    discount19: '240,000',
    discount20: '360,000+',
  },
  {
    product: 'Large Rx Bag',
    size: '5 x 2 x 10',
    listPrice: '$95',
    minQty: '3,000',
    discount15: '12,000',
    discount16: '18,000',
    discount17: '24,000',
    discount18: '96,000',
    discount19: '192,000',
    discount20: '288,000+',
  },
  {
    product: '6lb Bag',
    size: '6 x 3.5 x 11',
    listPrice: '$53',
    minQty: '1,000',
    discount15: '6,000',
    discount16: '10,000',
    discount17: '16,000',
    discount18: '24,000',
    discount19: '48,000',
    discount20: '72,000+',
  },
  {
    product: '12lb Bag',
    size: '6.5 x 4 x 13.5',
    listPrice: '$85',
    minQty: '1,000',
    discount15: '4,000',
    discount16: '6,000',
    discount17: '10,000',
    discount18: '18,000',
    discount19: '36,000',
    discount20: '54,000+',
  },
  {
    product: '20lb Bag',
    size: '8 x 5 x 17',
    listPrice: '$62',
    minQty: '500',
    discount15: '3,000',
    discount16: '5,000',
    discount17: '7,000',
    discount18: '9,000',
    discount19: '18,000',
    discount20: '27,000+',
  },
] as const

const partnerReasons = [
  'Stock and custom options in one supplier',
  'Blind/drop-ship at no extra charge',
  'Net 30 available for qualified accounts',
  '8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost.',
  'Same-day shipping on stock orders placed before 2pm ET',
  'Pallet orders welcome - up to 20% bulk savings',
  'Low minimums on custom',
] as const

const steps = [
  {
    number: '1',
    title: 'Request pricing sheet',
    copy: 'Tell us what categories and volumes your team wants to cover, and we will send the right pricing structure.',
  },
  {
    number: '2',
    title: 'Place your first order',
    copy: 'Start with single cases, mixed pallets, or full pallets depending on your customer mix and stocking plan.',
  },
  {
    number: '3',
    title: 'We ship direct to you or your customers',
    copy: 'Choose direct inbound freight for your warehouse or blind/drop-ship fulfillment for your downstream accounts.',
  },
] as const

const domesticReasons = [
  {
    title: 'No tariff risk',
    copy: 'Domestic sourcing keeps your bag program clear of import duties and trade-policy swings affecting Chinese goods.',
  },
  {
    title: 'No 6-8 week lead times',
    copy: 'Stock orders ship same day instead of sitting on a container schedule for months.',
  },
  {
    title: 'Low minimums',
    copy: 'We ship single cases on stock programs, so you can cover more accounts without oversized inventory bets.',
  },
  {
    title: 'Custom printing without massive commitments',
    copy: 'Private label programs stay accessible without the huge overseas quantity requirements.',
  },
  {
    title: 'Drop-ship ready',
    copy: 'We can blind ship to your customers directly, which overseas manufacturers typically will not support.',
  },
  {
    title: 'Reliable, consistent supply',
    copy: 'No port delays, no customs holds, and no surprise disruptions when your customers need reorders.',
  },
] as const

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="mt-0.5 h-5 w-5 flex-none text-brand" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8.7 12.2 10.9 14.4 15.6 9.7"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}

const tableCell = 'border-t border-line px-4 py-3'

export default function DistributorsPage() {
  return (
    <div>
      <StructuredData data={buildDistributorServiceJsonLd()} />
      <PageHero
        eyebrow="Distributor Program"
        title="Wholesale bag pricing for distributors and drop-ship programs."
        lede="BagSupplyCo partners with distributors to supply stock and custom bags for pharmacies, dispensaries, veterinary clinics, and retailers - by the case or by the pallet."
        actions={
          <>
            <Button size="lg" href="#request-form" arrow>
              Request a pricing sheet
            </Button>
            <Button size="lg" variant="secondary" href="/makeyourquote">
              Get a price
            </Button>
          </>
        }
        asideTone="light"
        aside={
          <aside className="rounded-panel bg-white p-6 sm:p-7">
            <Eyebrow tone="brand">Featured Category</Eyebrow>
            <p className="mt-3 text-sm font-semibold text-muted-text">
              <span className="text-ink">Rx Bags</span> <span aria-hidden="true">·</span> Top distributor mover
            </p>
            <Heading level={2} size="card" className="mt-3">
              Fast-moving pharmacy essentials.
            </Heading>
            <p className="mt-3 text-body">
              Stock white and kraft Rx bag programs are ideal for pharmacy supply distributors that need dependable
              turns, low minimums, and a clean path into private label.
            </p>
            <ul className="mt-5 space-y-3 border-t border-line pt-5 text-body">
              <li className="flex items-start gap-3">
                <CheckIcon />
                Stock sizes with no minimums
              </li>
              <li className="flex items-start gap-3">
                <CheckIcon />
                Custom print available: $75 setup per bag size, plus $35 per extra printed side
              </li>
              <li className="flex items-start gap-3">
                <CheckIcon />
                Same-day shipping on in-stock orders before 2pm ET
              </li>
            </ul>
          </aside>
        }
      />

      <Section>
        <SectionHeading
          title="Wholesale stock and private label bag programs for distributors."
          lede="Built for pharmacy supply, vet supply, dispensary supply, and broader wholesale accounts that need reliable fill rates and cleaner vendor consolidation."
        />

        <article className={cx(CARD_BASE, 'mt-10 grid grid-cols-1 overflow-hidden md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]')}>
          <div className="relative aspect-square border-b border-line bg-white md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-r">
            <Image
              src="/catalog/pharmacy/gs/GS-22-FRONT.webp"
              alt="White paper GS pharmacy Rx bag, front view"
              fill
              sizes="(min-width: 768px) 35vw, 90vw"
              className="object-contain p-6"
            />
          </div>
          <div className="min-w-0 p-6 sm:p-8">
            <Eyebrow tone="brand">Featured Product · Rx Bags</Eyebrow>
            <Heading level={3} size="card" className="mt-3">
              Rx bags that make reordering simple.
            </Heading>
            <p className="mt-3 max-w-2xl text-body">
              Rx bags are the anchor item for many wholesale programs because they move consistently, support
              independent and regional pharmacy accounts, and give distributors an easy path into stock plus custom
              private label supply.
            </p>
            <dl className="mt-6 grid grid-cols-1 gap-5 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <dt className="font-bold text-ink">Stock Options</dt>
                <dd className="mt-1 text-body">White and kraft pharmacy sizes with no minimums.</dd>
              </div>
              <div>
                <dt className="font-bold text-ink">Custom Options</dt>
                <dd className="mt-1 text-body">
                  Logo, address, and compliance messaging for private label pharmacy programs.
                </dd>
              </div>
            </dl>
          </div>
        </article>

        <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.title} className={cx(CARD_BASE, 'p-5 sm:p-6')}>
              <Eyebrow tone="muted">{product.note}</Eyebrow>
              <Heading level={3} size="step" className="mt-2">
                {product.title}
              </Heading>
              <p className="mt-2 text-body">{product.copy}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" border="y" containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading title="Programs sized for emerging distributors and high-volume wholesale buyers." />
        <ul className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-4 self-center sm:grid-cols-2">
          {volumeOptions.map((item) => (
            <li key={item} className="flex items-start gap-3 border-b border-line pb-4 text-lg text-body">
              <CheckIcon />
              <span className="min-w-0">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading
          title="Wholesale pallet pricing for distributor bag programs."
          lede="The more you order, the more you save - up to 20% off on high-volume orders."
        />

        <details className={cx(CARD_BASE, 'group mt-10 overflow-hidden')}>
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand sm:px-6 summary-plain">
            <span className="text-lg font-bold text-ink">View Pallet Pricing</span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
              Expand table
              <span
                aria-hidden="true"
                className="text-xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none"
              >
                +
              </span>
            </span>
          </summary>

          <div className="border-t border-line px-4 py-5 sm:px-6 sm:py-6">
            <div className="overflow-x-auto rounded-button border border-line">
              <table className="w-full min-w-[860px] bg-white text-left text-sm text-body">
                <caption className="sr-only">Wholesale pallet pricing per case by product and order quantity</caption>
                <thead className="bg-surface-cream text-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">Product</th>
                    <th scope="col" className="px-4 py-3 font-bold">Size</th>
                    <th scope="col" className="px-4 py-3 font-bold">List Price</th>
                    <th scope="col" className="px-4 py-3 font-bold">Min Qty</th>
                    <th scope="col" className="px-4 py-3 font-bold">15% Off</th>
                    <th scope="col" className="px-4 py-3 font-bold">16% Off</th>
                    <th scope="col" className="px-4 py-3 font-bold">17% Off</th>
                    <th scope="col" className="px-4 py-3 font-bold">18% Off</th>
                    <th scope="col" className="px-4 py-3 font-bold">19% Off</th>
                    <th scope="col" className="px-4 py-3 font-bold">20% Off</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingRows.map((row) => (
                    <tr key={row.product}>
                      <th scope="row" className={cx(tableCell, 'font-bold text-ink')}>
                        {row.product}
                      </th>
                      <td className={tableCell}>{row.size}</td>
                      <td className={cx(tableCell, 'font-bold text-brand')}>{row.listPrice}</td>
                      <td className={tableCell}>{row.minQty}</td>
                      <td className={tableCell}>{row.discount15}</td>
                      <td className={tableCell}>{row.discount16}</td>
                      <td className={tableCell}>{row.discount17}</td>
                      <td className={tableCell}>{row.discount18}</td>
                      <td className={tableCell}>{row.discount19}</td>
                      <td className={tableCell}>{row.discount20}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-sm text-muted-text">
              Prices shown per case. Contact us for custom volume quotes or mixed pallet pricing.
            </p>
            <div className="mt-5">
              <Button href="#request-form">Request a quote</Button>
            </div>
          </div>
        </details>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading title="A cleaner wholesale bag supply partner for distributor accounts." />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {partnerReasons.map((reason) => (
            <li key={reason} className={cx(CARD_BASE, 'flex items-start gap-3 p-5')}>
              <CheckIcon />
              <span className="min-w-0 font-semibold text-ink">{reason}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading title="A simple first wholesale bag order for distributor teams." />
        <Steps
          className="mt-10"
          steps={steps.map((step) => ({ title: step.title, detail: step.copy }))}
        />
      </Section>

      <Section tone="green">
        <Eyebrow tone="onDark">Domestic Advantage</Eyebrow>
        <SectionHeading
          className="mt-4"
          tone="white"
          title="Why Source Domestic?"
          lede="Give your customers a supply program that moves faster, carries less risk, and does not force oversized commitments just to get started."
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {domesticReasons.map((reason) => (
            <li key={reason.title} className="rounded-xl border border-white/15 bg-brand-deep p-5 sm:p-6">
              <Heading level={3} size="step" tone="white">
                {reason.title}
              </Heading>
              <p className="mt-2 text-white/85">{reason.copy}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="request-form"
        className="scroll-mt-28"
        containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
      >
        <div className="min-w-0">
          <SectionHeading
            title="Tell us what your wholesale distributor program needs."
            lede="Share your volume, product mix, and private label goals. We will respond with the right mix of case pricing, pallet pricing, and custom print guidance for your team."
          />
          <dl className="mt-8 space-y-5 border-t border-line pt-6">
            <div>
              <dt className="font-bold text-ink">Best Fit</dt>
              <dd className="mt-1 text-body">
                Pharmacy supply, veterinary supply, dispensary supply, and general retail wholesale teams.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-ink">Response Focus</dt>
              <dd className="mt-1 text-body">
                Stock assortment guidance, pallet breakpoints, and private label opportunities.
              </dd>
            </div>
          </dl>
        </div>

        <div className="min-w-0">
          <DistributorRequestForm />
        </div>

        <Callout
          className="lg:col-span-2"
          action={
            <Button variant="secondary" href="/admin">
              Log in to your account
            </Button>
          }
        >
          <strong className="text-ink">Already a customer?</strong> Access your account tools and customer portal
          here.
        </Callout>
      </Section>
    </div>
  )
}
