import type { Metadata } from 'next'
import Image from 'next/image'
import quoteProducts from '@/data/makeYourQuoteProducts.json'
import SizeLineup, { type LineupBag } from '@/components/home/SizeLineup'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import {
  Breadcrumbs,
  Button,
  CARD_BASE,
  Callout,
  Card,
  CheckList,
  DataTable,
  FaqSection,
  Heading,
  PageHero,
  ProductCard,
  Section,
  SectionHeading,
  TextLink,
  TrustList,
  cx,
} from '@/components/ui'
import { getCatalogOverviewPath, getCatalogProductsByIndustry, money } from '@/lib/catalogProducts'
import { getCatalogProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { GOOGLE_BUSINESS_URL, buildFaqJsonLd } from '@/lib/seo/structuredData'

// Target searches: "dispensary bags", "custom dispensary bags", "paper dispensary bags",
// "dispensary exit bags paper", "custom printed bags for dispensaries".
// Confirmed facts only. NO compliance claims: never say these bags are child-resistant, opaque-compliant
// or meet any state's cannabis packaging rules. Rules vary by state; the dispensary confirms its own.
export const metadata: Metadata = buildPageMetadata({
  title: 'Custom Paper Dispensary Bags',
  description:
    'White paper dispensary bags custom printed with your logo in up to 3 colors. #23, #25, #26 and #28 sizes, 4-case minimum, proof first, made in the USA.',
  path: '/dispensaries',
  imagePath: '/catalog/custom/2-color/CBC-25-FC2C.webp',
})


// Minimums confirmed by the owner: 4 cases per size, except 6,000 bags for the #25 and #28.
const LINEUP: LineupBag[] = [
  { item: '#23', label: 'Pinch bottom', w: 5, d: 2, h: 10, minimum: 12000, note: 'Small purchases' },
  { item: '#25', label: 'Square bottom', w: 6, d: 3.5, h: 11, minimum: 6000, note: 'The everyday exit bag' },
  { item: '#26', label: 'Square bottom', w: 6.5, d: 4, h: 13.5, minimum: 4000, note: 'Jars and bigger orders' },
  { item: '#28', label: 'Square bottom', w: 8, d: 5, h: 16.5, minimum: 6000, note: 'The largest orders' },
]

type QuoteProduct = { item: string; size: string; pack: number }

// Dimensions and case counts come straight from the quote tool's product data, so this table matches the price tool.
const sizeRows = LINEUP.flatMap((bag) => {
  const product = (quoteProducts as QuoteProduct[]).find((p) => p.item === bag.item)
  if (!product) return []
  return [
    {
      key: bag.item,
      cells: [
        bag.item,
        bag.label === 'Pinch bottom' ? 'Pinch bottom (gusseted)' : 'Square bottom (SOS)',
        product.size.split(/\s*x\s*/).map((n) => `${n}″`).join(' × '),
        product.pack.toLocaleString('en-US'),
        `${bag.minimum.toLocaleString('en-US')} bags`,
      ],
    },
  ]
})

const facts = [
  { value: '4 cases', label: 'Minimum per size (6,000 bags for #25 and #28)' },
  { value: '1 to 3 colors', label: 'On the front (3 colors on the #25 from 12,000 bags)' },
  { value: 'Proof first', label: 'Nothing prints until you approve' },
  { value: 'Made in the USA', label: 'Family bag makers since 1955' },
]

const printLevels: Record<string, { title: string; detail: string }> = {
  FC1C: { title: '1 color', detail: 'Your logo in one ink. The simplest way to put your name on every bag.' },
  FC2C: { title: '2 colors', detail: 'Room for a second brand color or a bolder logo.' },
  FC3C: { title: '3 colors', detail: 'The fullest look for detailed artwork. On the #25, 3 colors starts at 12,000 bags.' },
}

const heroRenders = [
  { src: '/catalog/custom/1-color/CBC-25-FC1C.webp', alt: 'White paper #25 bag with a sample 1-color logo' },
  { src: '/catalog/custom/2-color/CBC-25-FC2C.webp', alt: 'White paper #25 bag with a sample 2-color logo' },
  { src: '/catalog/custom/3-color/CBC-25-FC3C.webp', alt: 'White paper #25 bag with a sample 3-color logo' },
]

const steps = [
  { title: 'Get a price', detail: 'Pick a size, a quantity and 1, 2 or 3 ink colors. The quote tool shows your price right away.' },
  { title: 'Send your logo', detail: 'Send whatever art you have. We set it up for print and email you a digital proof.' },
  { title: 'Approve the proof', detail: 'Check every word, number and color. Nothing prints until you say yes.' },
  { title: 'We print and ship', detail: 'Typically ready 2–3 weeks after proof approval, longer around the holidays.' },
]

const reviews = [
  {
    text: 'I was very happy with the price, the service, and the quality of the bags. Thanks Marc',
    name: 'Robert S.',
    business: 'Elevated Herb',
  },
  {
    text: 'Great company with a quality product! Marc was so easy to work with.',
    name: 'Jonathan S.',
    business: 'Eugene OG',
  },
]

const faqItems = [
  {
    question: 'What size bags do dispensaries use?',
    answer:
      'It depends on the order. The #23 (5" x 2" x 10") pinch-bottom bag suits small purchases. The #25 square-bottom bag (6" x 3.5" x 11") is the everyday exit bag and stands open on the counter. The #26 (6.5" x 4" x 13.5") fits jars and bigger orders, and the #28 (8" x 5" x 16.5") handles the largest ones.',
  },
  {
    question: 'Are these bags child-resistant or compliant with my state’s exit bag rules?',
    answer:
      'We make plain white paper bags and do not claim they are child-resistant or that they meet any state’s cannabis packaging rules. Exit bag rules vary by state and can change, so please confirm your state’s current requirements before you order. Our exit bag guide is a starting point, not legal advice.',
  },
  {
    question: 'What can we print on our dispensary bags?',
    answer:
      'Your logo, phone number, website, address, Instagram handle and license number. We print up to 3 solid ink colors on the front, chosen from 24 stock ink colors, or a custom Pantone color match for about $175 one-time. 3-color printing on the #25 starts at 12,000 bags; 6,000–11,999 runs up to 2 colors. The gussets and back can be printed too, in one shared color.',
  },
  {
    question: 'Are there any artwork limits?',
    answer:
      'Yes. We print solid inks only, so no gradients or halftones. There is no white ink: any white in your logo shows as the white of the paper. We set up your art and send a digital proof before anything prints.',
  },
  {
    question: 'What is the minimum order for custom dispensary bags?',
    answer:
      'The minimum is 4 cases per size. For the #25 and #28 the minimum is 6,000 bags. That works out to 12,000 bags for the #23 and 4,000 bags for the #26.',
  },
  {
    question: 'Is there a setup fee?',
    answer:
      'There is a one-time $75 art and plate fee per bag size, plus $35 for each extra printed side. Reorders carry no new fee unless your art changes.',
  },
  {
    question: 'How long does it take, and what does shipping cost?',
    answer:
      'Custom orders are typically ready 2–3 weeks after you approve the proof, longer around the holidays. Orders of 8 or more cases have no freight charge, only a fuel surcharge. Orders under 8 cases ship UPS Ground at cost. Blank stock bags ship the same day if you order before 2pm ET.',
  },
]

function Stars() {
  return (
    <svg role="img" aria-label="5 out of 5 stars" viewBox="0 0 100 20" className="h-5 w-[100px]">
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"
          transform={`translate(${i * 20} 0)`}
          className="fill-brand"
        />
      ))}
    </svg>
  )
}

export default function DispensariesLandingPage() {
  const customProducts = getCatalogProductsByIndustry('custom')

  return (
    <div>
      <StructuredData data={buildFaqJsonLd(faqItems)} />
      <PageHero
        eyebrow="Dispensary bags"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Industries', href: '/industries' }, { label: 'Dispensaries' }]} />}
        title="Custom paper dispensary bags, printed with your logo"
        lede="White paper exit bags custom printed with your dispensary’s logo in up to 3 colors. Made in the USA by a family of bag makers in business since 1955."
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
        note="Prices online, no sales call needed. Most quotes take about 2 minutes."
        asideTone="light"
        aside={
          <div className="rounded-panel bg-white p-4 sm:p-6">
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
            <p className="mt-3 border-t border-line pt-3 text-sm text-body">
              The #25 exit bag in 1, 2 and 3 colors. Sample artwork shown.
            </p>
          </div>
        }
        facts={facts}
      />

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Paper exit bags with your name on them" />
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-body">
            <p>
              Looking for paper instead of mylar? We make white paper dispensary bags, custom printed with your
              dispensary’s logo, for customers to carry out the door. A printed paper exit
              bag puts your name, phone number and website in every customer’s hands, and it keeps the counter
              looking like your store.
            </p>
            <p>
              We are a family of bag makers, making bags in North Carolina and New Jersey since 1955. Every bag is
              made in the USA from paper with 45% post-consumer recycled content, which meets New Jersey’s 40%
              recycled-content law. We already supply dispensaries in New Jersey and New York, along with pharmacies
              and vet clinics.
            </p>
          </div>
        </div>
        <div className="min-w-0 self-start">
          <Heading level={3} size="step">
            Why dispensaries order from us
          </Heading>
          <TrustList className="mt-5" />
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Dispensary bag sizes"
          lede="Four square-bottom and pinch-bottom sizes, drawn to scale so you can compare them."
        />
        <div className="mt-10">
          <SizeLineup lineup={LINEUP} />
        </div>
        <DataTable
          className="mt-10 max-w-4xl"
          caption="Dispensary bag sizes, case counts and minimums"
          captionVisible
          minWidthClassName="min-w-[34rem]"
          columns={[
            { header: 'Size' },
            { header: 'Style' },
            { header: 'Dimensions (W × D × H, inches)' },
            { header: 'Bags per case', align: 'right' },
            { header: 'Custom minimum', align: 'right', tone: 'brand' },
          ]}
          rows={sizeRows}
        />
        <div className="mt-8 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <p className="text-body">
            <strong className="text-ink">#23 pinch bottom.</strong> Narrow and light, for small purchases like a
            single pre-roll, cartridge or pack of edibles.
          </p>
          <p className="text-body">
            <strong className="text-ink">#25 square bottom.</strong> The everyday exit bag. The flat bottom lets it
            stand open on the counter while your team packs the order.
          </p>
          <p className="text-body">
            <strong className="text-ink">#26 square bottom.</strong> Taller and deeper, for jars, accessories and
            orders with several items.
          </p>
          <p className="text-body">
            <strong className="text-ink">#28 square bottom.</strong> Our largest dispensary size, for big orders and
            bulky items.
          </p>
        </div>
      </Section>

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Custom printed bags for dispensaries" />
          <div className="mt-6 space-y-4 text-lg text-body">
            <p>
              We print up to 3 ink colors on the front of the bag. Choose from 24 stock ink colors, or get a custom Pantone color match for about $175 one-time. 3-color printing on the #25 starts at 12,000 bags; 6,000–11,999 runs up to 2 colors. The gussets
              and back can be printed too, in one shared color. You can put any of these on the bag:
            </p>
          </div>
          <CheckList
            className="mt-6"
            items={[
              'Your logo',
              'Phone number and website',
              'Store address',
              'Instagram handle',
              'License number',
            ]}
          />
          <p className="mt-6 text-body">
            Want to see how printing works in more detail? Read about{' '}
            <TextLink href="/custom-printing">our custom printing</TextLink>.
          </p>
        </div>
        <div className={cx(CARD_BASE, 'min-w-0 self-start p-6 sm:p-7')}>
          <Heading level={3} size="step">
            Artwork rules
          </Heading>
          <CheckList
            className="mt-5"
            items={[
              'Solid inks only: no gradients or halftones.',
              'No white ink. White areas in your logo show the white paper.',
              'Up to 3 colors on the front; gussets and back share one color.',
              '3-color printing on the #25 starts at 12,000 bags; 6,000–11,999 runs up to 2 colors.',
              '24 stock ink colors, or a custom Pantone color match for about $175 one-time.',
              'You approve a digital proof before anything prints.',
            ]}
          />
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Pick how many colors to print"
          lede="24 stock ink colors, or a custom Pantone color match for about $175 one-time. 3-color printing on the #25 starts at 12,000 bags; 6,000–11,999 runs up to 2 colors."
          action={{ href: '/catalog/custom', label: 'See every custom size' }}
        />
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {customProducts.map((product) => {
            const level = printLevels[product.sku] || { title: product.colorOptions[0] || 'Custom print', detail: '' }
            return (
              <ProductCard
                key={product.sku}
                href={getCatalogOverviewPath(product)}
                image={{
                  src: product.image,
                  alt: getCatalogProductAlt(product),
                  objectPosition: '64% 50%',
                  maxWidth: 190,
                }}
                title={level.title}
                meta={
                  <span className="font-normal text-body">
                    from <span className="font-bold text-brand">{money(product.startingPrice)}</span> a case
                  </span>
                }
                description={level.detail || undefined}
                cta="See sizes and prices"
              />
            )
          })}
        </ul>
      </Section>

      <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="Ordering, fees and shipping" />
          <CheckList
            className="mt-6"
            items={[
              '4 cases minimum per size (6,000 bags for the #25 and #28).',
              'A one-time $75 art and plate fee per bag size, plus $35 for each extra printed side.',
              'No new fee on reorders unless the art changes.',
              'You approve a digital proof before anything prints.',
              'Typically ready 2–3 weeks after proof approval, longer around the holidays.',
              '8+ cases: no freight charge, fuel surcharge only. Under 8 cases ships UPS Ground at cost.',
              'Blank stock bags ship the same day if you order before 2pm ET.',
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

      <Section tone="white" border="y" aria-labelledby="dispensary-reviews-heading">
        <SectionHeading id="dispensary-reviews-heading" title="What dispensary customers say" />
        <div className="mt-10 grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <figure className="overflow-hidden rounded-xl border border-line bg-white">
            <Image
              src="/images/customers/eugene-og-custom-25-dispensary-bag.webp"
              alt="Custom printed white paper #25 dispensary bag for Eugene OG with a green logo, QR code, and store address, standing on a dispensary counter"
              width={408}
              height={544}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted-text">
              Custom printed #25 for Eugene OG in Eugene, Oregon.
            </figcaption>
          </figure>
        <ul className="grid content-start gap-5">
          {reviews.map((review) => (
            <Card as="li" key={review.name} className="flex flex-col">
              <Stars />
              <blockquote className="mt-4 text-lg text-body">
                <p>&ldquo;{review.text}&rdquo;</p>
              </blockquote>
              <p className="mt-4 text-sm font-semibold text-ink">
                {review.name}, {review.business}
              </p>
              <p className="text-sm text-muted-text">Google review</p>
            </Card>
          ))}
        </ul>
        </div>
        <p className="mt-6 text-body">
          <a
            href={GOOGLE_BUSINESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand underline underline-offset-4"
          >
            See Bag Supply Co on Google
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Section>

      <FaqSection
        title="Dispensary bag questions"
        intro="Straight answers on sizes, printing, fees and shipping."
        items={faqItems}
        action={
          <Callout
            className="mt-6"
            action={
              <Button variant="secondary" href={contactTextHref}>
                Text {contactPhone}
              </Button>
            }
          >
            Checking what your bag needs to say? Read our{' '}
            <TextLink href="/blog/dispensary-exit-bag-requirements">dispensary exit bag guide</TextLink>, then confirm
            your state’s current rules.
          </Callout>
        }
      />
    </div>
  )
}
