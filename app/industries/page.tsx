import type { Metadata } from 'next'
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection'
import { ArrowLabel, Button, Card, Heading, PageHero, Section } from '@/components/ui'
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
    <div>
      <PageHero
        eyebrow="Industries"
        title="Bags for your kind of business."
        lede="Pick your industry to see the sizes, designs, and prices most stores like yours order."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog">
              Browse the catalog
            </Button>
          </>
        }
      />

      <Section aria-label="Industries">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map((item) => (
            <Card key={item.title} as="li" href={item.href} className="flex flex-col">
              <Heading level={2} size="card">
                {item.title}
              </Heading>
              <p className="mt-3 text-body">{item.copy}</p>
              <ArrowLabel className="mt-auto pt-5">See bags</ArrowLabel>
            </Card>
          ))}
        </ul>
      </Section>

      <IndustrySolutionsSection />
    </div>
  )
}
