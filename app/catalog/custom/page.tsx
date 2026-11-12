import type { Metadata } from 'next'
import Link from 'next/link'
import CustomCatalogClient from '@/components/catalog/CustomCatalogClient'
import RelatedIndustryLinks from '@/components/seo/RelatedIndustryLinks'
import { getCustomCatalogImages } from '@/lib/catalogImages'
import { getCatalogProductsByIndustry } from '@/lib/catalogProducts'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { CUSTOM_ORDER_STEPS, CUSTOM_PROOF_POINTS } from '@/lib/customCatalogContent'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'

const GOOD_TO_KNOW = [
  '4-case minimum for each bag size.',
  'A one-time $75 art and plate fee covers your first order. It applies again only if the art changes.',
  'Printing on the back or sides is available for an added setup fee.',
  'Orders of 8 cases or more ship freight-free to commercial addresses. Smaller orders ship at standard UPS rates.',
  'Lead time is about 4 weeks after you approve the proof.',
  'Paper is 30 to 50 lb machine-finished white paper.',
]

export const metadata: Metadata = buildPageMetadata({
  title: 'Custom Printed Wholesale Bags',
  description:
    'Compare custom printed wholesale bags for buyers who need branded paper bag options, production rules, and BagSupplyCo quote support.',
  path: '/catalog/custom',
  imagePath: '/catalog/custom/2-color/CBC-25-FC2C.webp',
})

export default function CustomCatalogPage() {
  const images = getCustomCatalogImages()
  const customProducts = getCatalogProductsByIndustry('custom')

  return (
    <div className="pb-16">
      <section className="page-hero">
        <div className="page-hero-inner">
          <Link href="/catalog" className="text-sm font-semibold text-white/80 underline decoration-1 underline-offset-4 hover:text-white">
            ← All bags
          </Link>
          <h1 className="heading-display mt-5">Custom printed paper bags</h1>
          <p className="mt-5 max-w-2xl text-lg muted-text">
            Your logo in 1, 2, or 3 ink colors on white paper bags. Pick a size below, and we send a digital proof
            before anything prints.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/makeyourquote" className="btn-primary">Get a price</Link>
            <a href={contactTextHref} className="btn-secondary">Text {contactPhone}</a>
          </div>
        </div>
        <div className="border-t border-white/15">
          <dl className="section-container grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:gap-x-10 md:py-8">
            {CUSTOM_PROOF_POINTS.map((point) => (
              <div key={point.label}>
                <dt className="sr-only">{point.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-extrabold text-white sm:text-[1.75rem]" style={{ fontStretch: '78%' }}>
                    {point.value}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-white/75">{point.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CustomCatalogClient images={images} products={customProducts} />

      <section className="section-container grid gap-12 py-16 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <h2 className="section-title">How ordering works</h2>
          <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {CUSTOM_ORDER_STEPS.map((step, index) => (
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
          <h2 className="text-2xl text-[#1A1A1A]">Good to know</h2>
          <ul className="mt-5 space-y-3">
            {GOOD_TO_KNOW.map((rule) => (
              <li key={rule} className="flex items-start gap-3 text-[#3D3D39]">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-[#1E4D2B]" />
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedIndustryLinks
        title="Custom bags by industry"
        intro="See the sizes and designs that fit your kind of store."
        links={[
          {
            href: '/dispensaries',
            label: 'Dispensary exit bags',
            description: 'Opaque white bags with your logo, license number, and warnings.',
          },
          {
            href: '/industries/pharmacies',
            label: 'Pharmacy bags',
            description: 'Prescription bags with your pharmacy name, or stock Rx designs.',
          },
          {
            href: '/industries/retail',
            label: 'Retail bags',
            description: 'Checkout bags for shops and storefronts.',
          },
        ]}
      />
    </div>
  )
}
