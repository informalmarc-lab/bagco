import type { Metadata } from 'next'
import IndustryProductCard from '@/components/pages/industry/IndustryProductCard'
import BagSizeTable from '@/components/pages/industry/BagSizeTable'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactPhoneHref } from '@/components/siteConfig'
import {
  Breadcrumbs,
  Button,
  Callout,
  CheckList,
  FaqSection,
  Heading,
  PageHero,
  Section,
  SectionHeading,
  TrustList,
} from '@/components/ui'
import { getCatalogOverviewPath, getCatalogProductsByIndustry, money } from '@/lib/catalogProducts'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'

// Target searches: "veterinary prescription bags", "vet prescription bags", "custom veterinary bags".
// Facts on this page come only from components/ui/trustFacts.ts, the product data and confirmed owner answers.
export const metadata: Metadata = buildPageMetadata({
  title: 'Veterinary Prescription Bags for Vet Clinics',
  description:
    'Veterinary prescription bags in white paper: stock vet designs or your clinic logo in up to 3 colors. 4-case minimum, proof first, made in the USA.',
  path: '/industries/veterinary',
  imagePath: '/catalog/veterinary/vb1/VB1-22-FRONT.webp',
})

const faqItems = [
  {
    question: 'What size veterinary prescription bag should a clinic use?',
    answer:
      'Most clinics use three sizes. The #22 pinch-bottom bag (4.5" x 2.25" x 11") fits medication bottles and blister packs. The #12 flat bag (7" x 10") fits discharge papers and small items. The #25 square-bottom bag (6" x 3.5" x 11") stands open on the counter for larger take-home orders.',
  },
  {
    question: 'Can you print our clinic logo on vet prescription bags?',
    answer:
      'Yes. We print your logo and contact details in 1, 2 or 3 ink colors on white paper bags. The minimum is 4 cases per size (6,000 bags for the #25 and #28). You approve a digital proof before anything prints, and orders are typically ready 2–3 weeks after proof approval (longer during the holiday season).',
  },
  {
    question: 'Is there a setup fee for custom veterinary bags?',
    answer:
      'There is a one-time $75 art and plate fee per bag size, plus $35 for each extra printed side (gussets or back). Reorders of the same design carry no new fee unless the art changes.',
  },
  {
    question: 'How much does shipping cost?',
    answer:
      'Orders of 8 or more cases have no freight charge, only a fuel surcharge. Orders under 8 cases ship UPS Ground at cost.',
  },
  {
    question: 'How fast do stock bags ship?',
    answer:
      'Blank stock bags ship the same day if you order before 2pm ET. Custom printed bags are typically ready 2–3 weeks after you approve the proof; the holiday season can run longer.',
  },
  {
    question: 'Are the bags made from recycled paper?',
    answer:
      'Yes. Our white paper bags contain 45% post-consumer recycled paper, which meets New Jersey’s 40% recycled-content law. All of our bags are made in the USA.',
  },
]

const steps = [
  {
    title: 'Get a price',
    detail: 'Pick a size, a quantity and 1, 2 or 3 ink colors in the online quote tool.',
  },
  {
    title: 'Send your logo',
    detail: 'We set up the art and send you a digital proof to approve.',
  },
  {
    title: 'Approve and we print',
    detail: 'Bags are typically ready 2–3 weeks after proof approval. Nothing prints until you say yes.',
  },
]

export default function VeterinaryIndustryPage() {
  const vetProducts = getCatalogProductsByIndustry('veterinary')
  const sizeSource = vetProducts[0]

  return (
    <div>
      <StructuredData data={buildFaqJsonLd(faqItems)} />
      <PageHero
        eyebrow="Vet clinics"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Industries', href: '/industries' }, { label: 'Veterinary' }]} />}
        title="Veterinary prescription bags for vet clinics"
        lede="White paper prescription bags for sending medications, discharge papers and take-home items out the door. Choose a stock veterinary design, or put your clinic’s logo on every bag in up to 3 colors."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/request-sample">
              Request a sample
            </Button>
          </>
        }
        note={
          <>
            4-case minimum per size <span aria-hidden="true">·</span> Proof before print{' '}
            <span aria-hidden="true">·</span> Made in the USA
          </>
        }
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Bags built for the clinic counter" />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            <p>
              A prescription bag is often the last thing a client takes home from a visit. It keeps a pet’s
              medication, dosing instructions and paperwork together, and it carries your clinic’s name home with
              them. Our veterinary prescription bags are white paper, sized for the bottles, blister packs and
              papers vet teams hand over every day.
            </p>
            <p>
              We are a family of bag makers, making bags in North Carolina and New Jersey since 1955. Today we
              serve about 700 pharmacies and vet clinics in New Jersey and about 500 in New York. Every bag is made in
              the USA from paper with 45% post-consumer recycled content.
            </p>
          </div>
        </div>
        <div className="min-w-0 self-start">
          <Heading level={3} size="step">
            Why clinics order from us
          </Heading>
          <TrustList className="mt-5" />
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Veterinary bag sizes"
          lede="The three sizes most clinics use. Measurements are width × depth (gusset) × height in inches; flat bags have no gusset."
        />
        {sizeSource && (
          <BagSizeTable
            className="mt-8 max-w-4xl"
            product={sizeSource}
            caption="Veterinary prescription bag sizes and stock case prices"
          />
        )}
        <div className="mt-8 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <Heading level={3} size="step">
              #22 pinch bottom
            </Heading>
            <p className="mt-2 text-body">
              The everyday medication bag. Narrow and tall, it fits pill bottles, liquid medications and blister
              packs.
            </p>
          </div>
          <div>
            <Heading level={3} size="step">
              #12 flat
            </Heading>
            <p className="mt-2 text-body">
              Flat with no gusset. Good for discharge instructions, vaccine records and small, flat items.
            </p>
          </div>
          <div>
            <Heading level={3} size="step">
              #25 square bottom
            </Heading>
            <p className="mt-2 text-body">
              Stands open on its own. Use it for larger orders, food samples or several medications at once.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="Stock veterinary designs"
          lede="Ready-made veterinary designs in all three sizes. Order by the case and see each design’s sizes and prices on its page."
          action={{ href: '/catalog/veterinary', label: 'View the veterinary catalog' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {vetProducts.map((product) => (
            <IndustryProductCard
              key={product.sku}
              href={getCatalogOverviewPath(product)}
              image={{ src: product.image, alt: getCatalogProductAlt(product) }}
              title={product.name}
              meta={`SKU ${product.sku}`}
              details={[product.caseCount]}
              price={`From ${money(product.startingPrice)} / case`}
              cta="See sizes and prices"
            />
          ))}
        </ul>
      </Section>

      <Section tone="white" border="y" containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Custom vet bags with your clinic logo" />
          <div className="mt-6 space-y-4 text-lg text-body">
            <p>
              Custom printed bags put your clinic’s name, logo, phone number and website in front of every client
              who walks out the door. We print in 1, 2 or 3 ink colors on the same white paper sizes shown above.
            </p>
          </div>
          <CheckList
            className="mt-6"
            items={[
              '1, 2 or 3 ink colors on white paper.',
              '4 cases minimum per size (6,000 bags for the #25 and #28).',
              'One-time $75 art and plate fee per bag size; $35 per extra printed side. No new fee on reorders unless the art changes.',
              'You approve a digital proof before anything prints.',
              'Typically ready 2–3 weeks after proof approval; longer around the holidays.',
              '8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost.',
            ]}
          />
        </div>
        <div className="min-w-0 self-start">
          <Heading level={3} size="step">
            How ordering works
          </Heading>
          <ol className="mt-5 grid gap-4">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand font-semibold text-white">
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <strong className="block text-ink">{step.title}</strong>
                  <span className="text-body">{step.detail}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button variant="secondary" href="/request-sample">
              Request a sample
            </Button>
          </div>
        </div>
      </Section>

      <FaqSection
        title="Veterinary prescription bag questions"
        intro="Straight answers on sizes, printing, setup fees and shipping."
        items={faqItems}
        action={
          <Callout
            className="mt-6"
            action={
              <Button variant="secondary" href={contactPhoneHref}>
                Call {contactPhone}
              </Button>
            }
          >
            Not sure which size fits your clinic? <strong className="text-ink">Ask for a sample</strong> or call us
            and we will help you pick.
          </Callout>
        }
      />
    </div>
  )
}
