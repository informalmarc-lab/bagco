import type { Metadata } from 'next'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, Callout, Card, Heading, PageHero, ProductCard, Section, SectionHeading, TextLink } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Custom Printing',
  description:
    'Custom paper bag printing programs with 1-color, 2-color, and 3-color options for pharmacy and retail teams.',
  path: '/custom-printing',
})

const capabilities = [
  '1-color custom printing',
  '2-color custom printing',
  '3-color custom printing',
  'Multiple bag sizes and formats',
  'Proofing path before production',
]

// Real product renders for the three color options (same images and quote links as the homepage print options).
const colorOptions = [
  { item: '25', colors: '1 color', image: '/catalog/custom/1-color/CBC-25-FC1C.webp' },
  { item: '26', colors: '2 colors', image: '/catalog/custom/2-color/CBC-26-FC2C.webp' },
  { item: '23', colors: '3 colors', image: '/catalog/custom/3-color/CBC-23-FC3C.webp' },
]

const howItWorks = [
  {
    title: 'Simple path from idea to proof.',
    copy: 'Start with your target size, print depth, and estimated case volume. We review the program, confirm the best bag format, and move into proofing before production begins.',
  },
  {
    // TODO(owner): "3-4 week" conflicts with the homepage "2 to 3 weeks". Wording kept as-is until the owner decides.
    title: 'Built for repeatable production windows.',
    copy: 'Most custom orders move on a 3-4 week production schedule after artwork approval. That keeps expectations clear for launch planning, reorders, and multi-location rollouts.',
  },
  {
    title: 'Send vector files when possible.',
    copy: 'AI, EPS, and print-ready PDF files are the fastest route. If your team is still organizing assets, we can review what you have and help shape the cleanest proofing plan.',
  },
]

const prepare = [
  'Logo or brand artwork',
  'Target bag sizes and case counts',
  'Desired print colors',
  'Any launch or reorder timeline requirements',
]

export default function CustomPrintingPage() {
  const printCapabilities = capabilities.slice(0, 3)
  const otherCapabilities = capabilities.slice(3)

  return (
    <div>
      <PageHero
        eyebrow="Custom Printing"
        title="Print Programs That Scale With Your Brand"
        lede="Choose the print depth that fits your budget and brand requirements, then move into a repeatable production process."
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
        <SectionHeading
          title="Print in one, two, or three colors."
          action={{ href: '/catalog/custom', label: 'See every size' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {colorOptions.map((option, index) => (
            <ProductCard
              key={option.item}
              href={`/makeyourquote?item=${option.item}`}
              image={{
                src: option.image,
                alt: `White paper #${option.item} bag printed with a sample ${option.colors} logo`,
              }}
              title={printCapabilities[index]}
              meta={`#${option.item} shown`}
              cta="Price this bag"
            />
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-body">
          {otherCapabilities.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-text">Sample artwork shown. Your logo, license number, and copy go in its place.</p>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading title="How it works" />
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {howItWorks.map((item) => (
            <Card as="article" key={item.title} className="min-w-0">
              <Heading level={3} size="step">
                {item.title}
              </Heading>
              <p className="mt-3 text-body">{item.copy}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <SectionHeading
            className="min-w-0"
            title="Custom printing works best when the reorder lane is clear."
            lede="We usually recommend aligning on your core bag sizes first, then deciding whether 1-color, 2-color, or 3-color printing gives the right balance of impact and cost. That keeps the quote grounded in how your team will actually reorder."
          />
          <Card className="min-w-0 self-start sm:p-7">
            <Heading level={3} size="step">
              What to prepare
            </Heading>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {prepare.map((item) => (
                <li key={item} className="flex items-start gap-3 py-3 text-body">
                  <span aria-hidden="true" className="font-bold text-brand">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/catalog/custom">
                Open custom catalog
              </Button>
            </div>
          }
        >
          Use the quote builder to send your logo, target bag size, and quantity for a structured production
          recommendation. Or <TextLink href={contactTextHref}>text our team</TextLink>.
        </Callout>
      </Section>
    </div>
  )
}
