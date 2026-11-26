import type { Metadata } from 'next'
import AudienceHome from '@/components/home/AudienceHome'
import GoogleReviews from '@/components/home/GoogleReviews'
import PhotoStrip from '@/components/home/PhotoStrip'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import StructuredData from '@/components/seo/StructuredData'
import { Button, Callout, FaqSection, ProductCard, Section, SectionHeading, Steps, TextLink } from '@/components/ui'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { buildFaqJsonLd } from '@/lib/seo/structuredData'

export const metadata: Metadata = buildPageMetadata({
  title: 'Custom Printed Paper Bags for Dispensaries, Pharmacies, and Vet Clinics | Bag Supply Co',
  description:
    'Custom printed white paper bags for dispensaries, pharmacies, and vet clinics. Family-made in Monroe, NC since 1955. Get a price online.',
  path: '/',
  imagePath: '/catalog/custom/3-color/CBC-25-FC3C.webp',
})

const steps = [
  {
    title: 'Get a price',
    detail: 'Pick a size, quantity, and number of colors. The quote tool shows your price right away.',
  },
  {
    title: 'Send your logo',
    detail: 'Email whatever you have. We turn it into print-ready art and send you a digital proof.',
  },
  {
    title: 'Approve and we print',
    detail: 'Once you sign off on the proof, your bags go on press and ship to your door.',
  },
]

const printOptions = [
  {
    colors: '1 color',
    item: '25',
    image: '/catalog/custom/1-color/CBC-25-FC1C.webp',
    detail: 'The classic logo bag. Clean and easy to read.',
  },
  {
    colors: '2 colors',
    item: '26',
    image: '/catalog/custom/2-color/CBC-26-FC2C.webp',
    detail: 'Same price as 1 color. More room for your brand.',
  },
  {
    colors: '3 colors',
    item: '23',
    image: '/catalog/custom/3-color/CBC-23-FC3C.webp',
    detail: 'Full-color look. Adds 25% on smaller runs.',
  },
]

const otherIndustries = [
  { label: 'Smoke shops', href: '/industries/smoke-shops' },
  { label: 'Retail', href: '/industries/retail' },
  { label: 'Distributors', href: '/distributors' },
]

const faqItems = [
  {
    question: 'What is the minimum order?',
    answer:
      '4 cases per size. For the #25 the minimum is 6,000 bags. Each size is priced on its own quantity.',
  },
  {
    question: 'How many colors can you print?',
    answer:
      'Up to 3 colors on the front. The sides and back can print too, all in one single color, for a one-time charge per side.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Most orders ship 2 to 3 weeks after you approve the proof. The holiday season can run longer, so order early. Need bags sooner? We can ship plain stock bags to hold you over.',
  },
  {
    question: 'Can you print my license number and warnings?',
    answer:
      'Yes. We print whatever copy you send: license number, address, website, and required warnings. Check your state rules for what your exit bag must say.',
  },
  {
    question: 'How much is shipping?',
    answer:
      'Orders of 8 cases or more have no freight charge, only a fuel surcharge based on your zone. Smaller orders ship UPS Ground at cost.',
  },
]

export default function Home() {
  return (
    <div className="pb-0">
      <StructuredData data={buildFaqJsonLd(faqItems)} />

      <AudienceHome />

      <PhotoStrip />

      {/* Print options: real product renders, each one a shortcut into the quote tool */}
      <Section tone="white" border="bottom">
        <SectionHeading
          title="Print in one, two, or three colors."
          lede="Choose from 24 stock inks, or match your brand color for a one-time ink charge. We send a digital proof before anything prints."
          action={{ href: '/catalog/custom', label: 'See every size' }}
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {printOptions.map((option) => (
            <ProductCard
              key={option.colors}
              href={`/makeyourquote?item=${option.item}`}
              image={{
                src: option.image,
                alt: `White paper #${option.item} bag printed with a sample ${option.colors} logo`,
              }}
              title={option.colors}
              meta={`#${option.item} shown`}
              description={option.detail}
              cta="Price this bag"
            />
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-text">Sample artwork shown. Your logo, license number, and copy go in its place.</p>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading title="How ordering works" />
        <Steps steps={steps} className="mt-10" />
        <Callout className="mt-12" action={<Button href="/makeyourquote">Get a price</Button>}>
          Our white paper is 45% post-consumer recycled. We also make bags for{' '}
          {otherIndustries.map((item, index) => (
            <span key={item.href}>
              <TextLink href={item.href}>{item.label.toLowerCase()}</TextLink>
              {index < otherIndustries.length - 2 ? ', ' : index === otherIndustries.length - 2 ? ', and ' : '.'}
            </span>
          ))}
        </Callout>
      </Section>

      {/* Reviews: real Google reviews from data/reviews.json (renders nothing if none qualify) */}
      <GoogleReviews />

      {/* FAQ */}
      <FaqSection
        title="Common questions"
        intro="Something else on your mind? Text us and a person on our team will answer."
        items={faqItems}
        action={
          <Button variant="secondary" href={contactTextHref} className="mt-6">
            Text {contactPhone}
          </Button>
        }
      />
    </div>
  )
}
