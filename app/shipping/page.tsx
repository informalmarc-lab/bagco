import type { Metadata } from 'next'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, Callout, Card, Heading, PageHero, Section, SectionHeading, TextLink, TrustList } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Shipping Policy',
  description:
    'Shipping and fuel surcharge policy for Bag Supply Co orders by case volume and zone group.',
  path: '/shipping',
})

const rules = [
  'Orders under 8 cases ship UPS Ground and freight is added to invoice.',
  'Orders at 8+ cases use Fuel Surcharge (FSC) only based on zone group.',
  'Large LTL orders use pallet-based Fuel Surcharge (FSC) and are confirmed after review.',
]

const zones = [
  { label: 'UPS Zones 2-3', value: '5.0% Fuel Surcharge (FSC)' },
  { label: 'UPS Zones 4-6', value: '7.5% Fuel Surcharge (FSC)' },
  { label: 'UPS Zones 7-8', value: '10.0% Fuel Surcharge (FSC)' },
]

// Short scannable labels for the three rules above (presentation only; the rule wording is unchanged).
const ruleLabels = ['Under 8 cases', '8 cases or more', 'Large LTL orders']

export default function ShippingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Shipping Policy"
        title="Freight and FSC Rules"
        lede="Shipping is calculated by case volume and destination zone. Use these rules when planning quote totals."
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
      />

      <Section>
        <SectionHeading title="How freight is charged" />
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {rules.map((rule, index) => (
            <Card as="li" key={rule} className="min-w-0">
              <Heading level={3} size="step">
                {ruleLabels[index]}
              </Heading>
              <p className="mt-3 text-body">{rule}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Fuel surcharge groups"
          lede="FSC stands for Fuel Surcharge — a percentage added to orders based on shipping zone, replacing flat freight rates on qualifying case volumes."
        />
        <div className="mt-10 max-w-2xl overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[18rem] border-collapse text-left">
            <caption className="sr-only">Fuel surcharge by UPS zone group</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-5 py-3 text-sm font-semibold text-muted-text">
                  Zone group
                </th>
                <th scope="col" className="px-5 py-3 text-sm font-semibold text-muted-text">
                  Surcharge
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {zones.map((zone) => (
                <tr key={zone.label}>
                  <th scope="row" className="px-5 py-4 font-semibold text-ink">
                    {zone.label}
                  </th>
                  <td className="px-5 py-4 font-semibold text-brand">{zone.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading title="Good to know" />
          <TrustList facts={['freight', 'sameDayStock', 'blindDropship']} className="min-w-0 lg:pt-3" />
        </div>
        <Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
          Questions about freight on a large order? <TextLink href="/contact">Contact our team</TextLink> or text{' '}
          <TextLink href={contactTextHref}>{contactPhone}</TextLink>.
        </Callout>
      </Section>
    </div>
  )
}
