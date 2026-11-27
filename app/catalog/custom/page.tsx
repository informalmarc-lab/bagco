import type { Metadata } from 'next'
import CustomCatalogClient from '@/components/catalog/CustomCatalogClient'
import RelatedIndustryLinks from '@/components/seo/RelatedIndustryLinks'
import { getCustomCatalogImages } from '@/lib/catalogImages'
import { getCatalogProductsByIndustry } from '@/lib/catalogProducts'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { CUSTOM_ORDER_STEPS, CUSTOM_PROOF_POINTS } from '@/lib/customCatalogContent'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { Breadcrumbs, Button, Callout, Card, PageHero, Section, SectionHeading, Steps, TRUST_FACTS } from '@/components/ui'

const GOOD_TO_KNOW = [
  '4-case minimum for each bag size.',
  'A one-time $75 art and plate fee covers your first order. It applies again only if the art changes.',
  'Printing on the back or sides is available for an added setup fee.',
  '8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost.',
  'Lead time is 2–3 weeks after proof approval (the holiday season can run longer).',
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
    <div>
      <PageHero
        breadcrumbs={<Breadcrumbs items={[{ label: 'All bags', href: '/catalog' }, { label: 'Custom printed paper bags' }]} />}
        title="Custom printed paper bags"
        lede="Your logo in 1, 2, or 3 ink colors on white paper bags. Pick a size below, and we send a digital proof before anything prints."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href={contactTextHref}>
              Text {contactPhone}
            </Button>
          </>
        }
        facts={CUSTOM_PROOF_POINTS}
      />

      <CustomCatalogClient images={images} products={customProducts} />

      <Section tone="white" border="y" containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="How ordering works" />
          <Steps steps={CUSTOM_ORDER_STEPS} columns={2} numberSize="md" className="mt-10" />
        </div>
        <Card className="self-start">
          <h2 className="text-2xl text-ink">Good to know</h2>
          <ul className="mt-5 space-y-3">
            {GOOD_TO_KNOW.map((rule) => (
              <li key={rule} className="flex items-start gap-3 text-body">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-brand" />
                {rule}
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <RelatedIndustryLinks
        tone="cream"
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
      >
        <Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
          {TRUST_FACTS.proofFirst}. {TRUST_FACTS.recycledPaper}.
        </Callout>
      </RelatedIndustryLinks>
    </div>
  )
}
