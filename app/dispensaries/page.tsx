import type { Metadata } from 'next'
import Image from 'next/image'
import FallbackImage from '@/components/FallbackImage'
import SizeLineup, { DISPENSARY_LINEUP } from '@/components/home/SizeLineup'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import {
  Button,
  CARD_BASE,
  CARD_LINK,
  Callout,
  Heading,
  PageHero,
  ProductCard,
  Section,
  SectionHeading,
  SmartLink,
  Steps,
  TextLink,
  cx,
} from '@/components/ui'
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

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="mt-0.5 h-5 w-5 flex-none text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5 8 14.5 16 5.5" />
    </svg>
  )
}

export default function DispensariesLandingPage() {
  const paperProducts = getCatalogProductsByIndustry('dispensary')
  const customProducts = getCatalogProductsByIndustry('custom')

  return (
    <div>
      <PageHero
        eyebrow="Dispensary bags"
        title="Custom printed exit bags for dispensaries."
        lede="Opaque white paper bags printed with your logo, license number, and required warnings. Made in Monroe, North Carolina by a family that has been making bags since 1955."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href="/catalog?industry=dispensary">
              See stock exit bags
            </Button>
          </>
        }
        note="Prices online, no sales call needed. Most quotes take 2 minutes."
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
              The #25 exit bag in 1, 2, and 3 colors. Sample artwork shown.
            </p>
          </div>
        }
        facts={facts}
      />

      <Section>
        <SectionHeading
          title="Three sizes cover most dispensaries."
          lede="Drawn to scale, so you can see what fits your counter."
        />
        <div className="mt-10">
          <SizeLineup lineup={DISPENSARY_LINEUP} />
        </div>
      </Section>

      <Section tone="white" border="y">
        <SectionHeading
          title="Pick how many colors to print."
          lede="Choose from 24 stock inks, or match your brand color for a one-time ink charge."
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

      <Section containerClassName="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
        <div className="min-w-0">
          <SectionHeading title="How ordering works" />
          <Steps steps={steps} columns={2} className="mt-10" />
        </div>
        <div className={cx(CARD_BASE, 'self-start p-6 sm:p-7')}>
          <Heading level={2} size="step">
            Have these ready for a faster quote
          </Heading>
          <ul className="mt-5 space-y-3">
            {quoteDetails.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-body">
                <CheckIcon />
                {detail}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <Button href="/makeyourquote" fullWidth>
              Get a price
            </Button>
            <Button variant="secondary" href={contactTextHref} fullWidth>
              Text {contactPhone}
            </Button>
          </div>
        </div>
      </Section>

      <Section
        tone="white"
        border="top"
        containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16"
      >
        <div className="min-w-0">
          <SectionHeading
            title="Need bags this week?"
            lede="Stock exit bags ship fast. Use them now, then switch to your own printed bag when it is ready."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="secondary" href="/catalog?industry=dispensary">
              Browse stock exit bags
            </Button>
          </div>
        </div>
        <ul className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          {paperProducts.slice(0, 4).map((product) => (
            <li key={product.slug} className="flex">
              <SmartLink
                href={getCatalogOverviewPath(product)}
                className={cx(CARD_BASE, CARD_LINK, 'grid w-full grid-cols-[88px_minmax(0,1fr)] items-center gap-4 p-3')}
              >
                <div className="relative aspect-square overflow-hidden rounded-button bg-white">
                  <FallbackImage
                    src={product.image}
                    fallbackSrc="/images/catalog/placeholder.svg"
                    alt={getCatalogProductAlt(product)}
                    fill
                    className="object-contain"
                    sizes="88px"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="break-words text-xl leading-tight text-ink">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm text-body">From {money(product.startingPrice)} a case</p>
                </div>
              </SmartLink>
            </li>
          ))}
        </ul>
        <Callout
          className="lg:col-span-2"
          action={
            <Button href="/makeyourquote">Get a price</Button>
          }
        >
          Not sure what your bag has to say?{' '}
          <TextLink href="/blog/dispensary-exit-bag-requirements">Read the exit bag guide</TextLink>, and check your
          state rules.
        </Callout>
      </Section>
    </div>
  )
}
