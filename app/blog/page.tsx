import type { Metadata } from 'next'
import Link from 'next/link'
import BlogPhoto from '@/components/pages/blog/BlogPhoto'
import { BLOG_POST_MEDIA, type BlogPostSlug } from '@/components/pages/blog/postMedia'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { ArrowLabel, Button, CARD_BASE, Callout, Heading, PageHero, Section, cx } from '@/components/ui'
import { buildMetaWithCanonical } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = buildMetaWithCanonical({
  title: 'Paper Bag Buying Guides & Insights | Bag Supply Co Blog',
  description:
    'Guides on pharmacy, dispensary, veterinary, and retail bag programs, including sizing, case planning, compliance, and custom print timelines.',
  path: '/blog',
})

const posts = [
  {
    slug: 'how-many-pharmacy-bags-per-case',
    title: 'How Many Pharmacy Bags Come Per Case? A Complete Size Guide',
    date: '2026-03-07',
    excerpt:
      'Standard Rx sizes, common case quantities, and a practical formula for forecasting monthly case demand from prescription volume.',
  },
  {
    slug: 'rx-bag-sizes-chart',
    title: 'Rx Bag Sizes Explained: Which Size Is Right for Your Pharmacy?',
    date: '2026-03-06',
    excerpt:
      'A breakdown of #6, #8, #10, #12, and #14 bag sizes with clear recommendations on matching size to prescription type.',
  },
  {
    slug: 'dispensary-exit-bag-requirements',
    title: 'Dispensary Exit Bag Requirements by State (2025 Guide)',
    date: '2026-03-05',
    excerpt:
      'How to approach opaque, resealable, and child-resistant requirements with a scalable compliance and bulk-ordering process.',
  },
  {
    slug: 'child-resistant-vs-standard-pharmacy-bags',
    title: "Child-Resistant vs Standard Pharmacy Bags: What's the Difference?",
    date: '2026-03-04',
    excerpt:
      'A practical comparison of compliance use cases, cost impact, and operations tradeoffs across standard and child-resistant formats.',
  },
  {
    slug: 'how-to-order-custom-printed-paper-bags',
    title: 'How to Order Custom Printed Paper Bags: A Step-by-Step Guide',
    date: '2026-03-03',
    excerpt:
      'From size planning and artwork prep to proofing, production, and delivery scheduling for custom print programs.',
  },
  {
    slug: 'veterinary-bag-sizes-guide',
    title: 'Veterinary Bag Sizes: What Most Vet Clinics Actually Need',
    date: '2026-03-02',
    excerpt:
      'A clinic-focused guide to matching bag sizes with medication handoff, food samples, and reorder strategy.',
  },
  {
    slug: 'buying-direct-vs-distributor-pharmacy-bags',
    title: "Buying Pharmacy Bags Direct vs. Through a Distributor: What's the Difference?",
    date: '2026-03-01',
    excerpt:
      'A side-by-side comparison of cost, lead time, customization, and minimum order differences across sourcing models.',
  },
  {
    slug: 'custom-bag-lead-times',
    title: 'Custom Printed Bag Lead Times: What to Expect in 2025',
    date: '2026-02-28',
    excerpt:
      'What drives stock versus custom lead times and how to build a reorder system that avoids running out.',
  },
]

function formatDate(value: string): string {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title="Bag buying guides"
        lede="Sizes, rules, lead times, and how to order. Written for pharmacies, dispensaries, vet clinics, and shops."
      />

      <Section aria-label="All guides">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {posts.map((post, index) => {
            const media = BLOG_POST_MEDIA[post.slug as BlogPostSlug]
            return (
              <li
                key={post.slug}
                className={cx(
                  CARD_BASE,
                  'group relative grid min-w-0 grid-cols-1 overflow-hidden transition-[border-color,box-shadow] hover:border-brand hover:shadow-card-hover focus-within:border-brand focus-within:shadow-card-hover motion-reduce:transition-none sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]',
                )}
              >
                {media ? (
                  <BlogPhoto
                    image={media.image}
                    decorative
                    zoomOnHover
                    priority={index === 0}
                    aspect="landscape"
                    sizes="(min-width: 640px) 160px, 100vw"
                    className="border-b border-line sm:aspect-auto sm:h-full sm:min-h-[13rem] sm:border-b-0 sm:border-r"
                  />
                ) : null}
                <div className="flex min-w-0 flex-col p-5 sm:p-6">
                  <p className="text-sm text-muted-text">
                    {media ? (
                      <>
                        <span className="font-bold uppercase tracking-[0.14em] text-brand">{media.category}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                      </>
                    ) : null}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                  <Heading level={2} size="step" className="mt-3 break-words">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="after:absolute after:inset-0 after:content-[''] group-hover:underline group-hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {post.title}
                    </Link>
                  </Heading>
                  <p className="mt-3 text-body">{post.excerpt}</p>
                  <ArrowLabel className="mt-auto pt-5">Read the guide</ArrowLabel>
                </div>
              </li>
            )
          })}
        </ul>

        <Callout
          className="mt-12"
          action={
            <div className="flex flex-wrap gap-3">
              <Button href="/makeyourquote" arrow>
                Get a price
              </Button>
              <Button variant="secondary" href={contactTextHref}>
                Text {contactPhone}
              </Button>
            </div>
          }
        >
          Not sure which size you need? Text us and a person on our team will answer.
        </Callout>
      </Section>
    </>
  )
}
