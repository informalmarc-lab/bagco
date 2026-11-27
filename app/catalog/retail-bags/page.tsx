import type { Metadata } from 'next'
import Link from 'next/link'
import FallbackImage from '@/components/FallbackImage'
import RelatedIndustryLinks from '@/components/seo/RelatedIndustryLinks'
import { money } from '@/lib/catalogProducts'
import { getAllRetailProducts, getRetailStartingPrice } from '@/lib/retailCatalog'
import { getRetailProductAlt } from '@/lib/seo/imageAlt'
import { buildPageMetadata } from '@/lib/seo/pageMetadata'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Breadcrumbs, Button, Callout, CARD_BASE, cx, Heading, PageHero, Section, SpecList } from '@/components/ui'

export const metadata: Metadata = buildPageMetadata({
  title: 'Wholesale Retail Bags',
  description:
    'Shop wholesale retail bags for checkout counters that need fixed pricing, fast reorder options, and BagSupplyCo buying support.',
  path: '/catalog/retail-bags',
  imagePath: '/images/catalog/retail-bags/thank-you-t-shirt-bags-main.webp',
})

export default function RetailBagsPage() {
  const products = getAllRetailProducts()
  const startingPrice = getRetailStartingPrice()

  return (
    <div>
      <PageHero
        breadcrumbs={<Breadcrumbs items={[{ label: 'Catalog', href: '/catalog' }, { label: 'Retail Bags' }]} />}
        title="Wholesale Retail Checkout Bags"
        lede="Stocked checkout bag options for convenience stores, gift shops, and everyday retail counters with clear case pricing and shipping breakpoints."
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
        note={
          <>
            Starting at {money(startingPrice)} / case · No freight charge on 8+ cases
          </>
        }
      />

      <Section aria-label="Retail bags">
        <ul className="grid grid-cols-1 gap-6">
          {products.map((product, index) => (
            <li key={product.slug} className="min-w-0">
              <article
                className={cx(
                  CARD_BASE,
                  'group grid grid-cols-1 overflow-hidden transition-[border-color,box-shadow] hover:border-brand hover:shadow-card-hover motion-reduce:transition-none md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]',
                )}
              >
                <Link
                  href={`/catalog/retail-bags/${product.slug}`}
                  className="relative block aspect-[4/3] overflow-hidden border-b border-line bg-white md:aspect-auto md:min-h-[320px] md:border-b-0 md:border-r"
                  tabIndex={-1}
                >
                  <FallbackImage
                    src={product.image}
                    fallbackSrc="/images/catalog/placeholder.svg"
                    alt={getRetailProductAlt(product)}
                    fill
                    priority={index === 0}
                    className="absolute inset-0 object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    sizes="(max-width: 768px) 100vw, 600px"
                  />
                </Link>

                <div className="flex min-w-0 flex-col p-6 md:p-8">
                  <p className="text-sm font-semibold text-muted-text">SKU {product.sku}</p>
                  <Heading level={2} size="band" className="mt-2 break-words">
                    <Link
                      href={`/catalog/retail-bags/${product.slug}`}
                      className="hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {product.name}
                    </Link>
                  </Heading>
                  <p className="mt-3 text-body">{product.description}</p>
                  <SpecList
                    className="mt-5"
                    rows={product.variants.map((variant) => ({
                      label: variant.label,
                      value: `${variant.caseCount.toLocaleString('en-US')}/case at ${money(variant.price)}`,
                    }))}
                  />
                  <p className="mt-5 text-sm text-body">
                    From{' '}
                    <span className="font-display text-2xl font-extrabold text-brand" style={{ fontStretch: '78%' }}>
                      {money(Math.min(...product.variants.map((variant) => variant.price)))}
                    </span>{' '}
                    / case
                  </p>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <Button href={`/catalog/retail-bags/${product.slug}`} arrow>
                      View product
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      <RelatedIndustryLinks
        title="Related retail and smoke shop bag pages."
        intro="Use these industry pages when you want buying guidance for specific retail environments before choosing a checkout bag SKU."
        links={[
          {
            href: '/industries/retail',
            label: 'Wholesale Retail Bags for Stores',
            description: 'Review checkout bag guidance for convenience stores, gift shops, and general retail counters.',
          },
          {
            href: '/industries/smoke-shops',
            label: 'Smoke Shop Carryout Bags',
            description: 'Compare a specialty retail bag program with discreet paper and add-on packaging options.',
          },
        ]}
      >
        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href={contactTextHref}>
                Text {contactPhone}
              </Button>
            </div>
          }
        >
          Not sure which bag? Text us or get a price online.
        </Callout>
      </RelatedIndustryLinks>
    </div>
  )
}
