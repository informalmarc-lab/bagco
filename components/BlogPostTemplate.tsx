import NewsletterSignup from '@/components/NewsletterSignup'
import StructuredData from '@/components/seo/StructuredData'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Arrow, Breadcrumbs, Button, Callout, Card, Eyebrow, Heading, PageHero, Section } from '@/components/ui'
import BlogPhoto from '@/components/pages/blog/BlogPhoto'
import type { BlogPostMedia } from '@/components/pages/blog/postMedia'

export type BlogPostSection = {
  heading: string
  paragraphs: string[]
}

export type BlogPostInternalLink = {
  href: string
  label: string
}

type BlogPostTemplateProps = {
  title: string
  date: string
  intro: string
  sections: BlogPostSection[]
  internalLinks: BlogPostInternalLink[]
  /** Presentational only: topic label (hero eyebrow) and a real bag photo (hero aside). */
  media?: BlogPostMedia
}

function formatDate(value: string): string {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const QUOTE_HREF = '/makeyourquote'

export default function BlogPostTemplate({
  title,
  date,
  intro,
  sections,
  internalLinks,
  media,
}: BlogPostTemplateProps) {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: intro,
    datePublished: date,
    dateModified: date,
    author: { '@type': 'Organization', name: 'Bag Supply Co' },
    publisher: { '@type': 'Organization', name: 'Bag Supply Co' },
  }

  // Anchor ids for the in-page contents list (unique even if two headings slugify the same).
  const seen = new Map<string, number>()
  const anchored = sections.map((section) => {
    const base = `section-${slugify(section.heading) || 'part'}`
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    return { ...section, id: count ? `${base}-${count + 1}` : base }
  })

  // The quote link becomes the primary "Get a price" button; the rest render as related cards.
  const relatedLinks = internalLinks.filter((item) => item.href !== QUOTE_HREF)
  const midArticleIndex = anchored.length > 4 ? 2 : -1

  return (
    <>
      <StructuredData data={articleJsonLd} />
      <article aria-labelledby="post-title">
        <PageHero
          titleId="post-title"
          breadcrumbs={
            <Breadcrumbs
              items={[
                { label: 'Blog', href: '/blog' },
                { label: title },
              ]}
            />
          }
          eyebrow={media?.category ?? 'Bag Supply Co Blog'}
          title={title}
          lede={intro}
          actions={
            <>
              <Button size="lg" href={QUOTE_HREF} arrow>
                Get a price
              </Button>
              <Button size="lg" variant="secondary" href={contactTextHref}>
                Text {contactPhone}
              </Button>
            </>
          }
          note={<time dateTime={date}>{formatDate(date)}</time>}
          aside={
            media ? (
              <BlogPhoto
                image={media.image}
                priority
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 260px"
                className="mx-auto max-w-[260px] rounded-card sm:max-w-[320px] lg:max-w-[360px]"
              />
            ) : undefined
          }
        />

        <Section containerClassName="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="In this guide" className="hidden lg:block">
            <div className="sticky top-28">
              <Eyebrow tone="muted">In this guide</Eyebrow>
              <ol className="mt-4 grid gap-3 border-l border-line pl-4 text-sm">
                {anchored.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-semibold leading-snug text-body underline-offset-4 hover:text-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 max-w-[68ch] break-words">
            {anchored.map((section, index) => (
              <div key={section.id}>
                <section
                  aria-labelledby={section.id}
                  className={index === 0 ? undefined : 'mt-12 border-t border-line pt-12 md:mt-14 md:pt-14'}
                >
                  <Heading level={2} size="band" id={section.id} className="scroll-mt-28">
                    {section.heading}
                  </Heading>
                  <div className="mt-5 grid gap-5">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-lg leading-relaxed text-body">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
                {index === midArticleIndex ? (
                  <Callout
                    className="mt-12 md:mt-14"
                    action={
                      <Button href={QUOTE_HREF} arrow>
                        Get a price
                      </Button>
                    }
                  >
                    Know your sizes and quantities? Prices are online, no sales call needed.
                  </Callout>
                ) : null}
              </div>
            ))}
          </div>
        </Section>
      </article>

      <aside aria-labelledby="post-related-title">
        <Section tone="white" border="y">
          <Heading level={2} size="band" id="post-related-title">
            Keep reading
          </Heading>
          {relatedLinks.length ? (
            <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedLinks.map((item) => (
                <Card key={item.href} as="li" href={item.href} className="flex min-h-[44px] items-start justify-between gap-4">
                  <span className="min-w-0 break-words font-display text-2xl font-extrabold leading-tight text-ink">
                    {item.label}
                  </span>
                  <span className="pt-1 text-xl font-bold text-brand">
                    <Arrow />
                  </span>
                </Card>
              ))}
            </ul>
          ) : null}
          <Callout
            className="mt-12"
            action={
              <div className="flex flex-wrap gap-3">
                <Button href={QUOTE_HREF} arrow>
                  Get a price
                </Button>
                <Button variant="secondary" href={contactTextHref}>
                  Text {contactPhone}
                </Button>
              </div>
            }
          >
            Every order starts with a price online and a proof you approve before anything prints.
          </Callout>
        </Section>

        <Section padding="compact">
          <NewsletterSignup
            source="blog-post"
            heading="Want updates on new bag designs and industry news? Subscribe below."
            subheading="Get practical packaging insights, seasonal reminders, and new bag launches sent directly to your inbox."
            microcopy="No spam. Unsubscribe anytime."
            compact
          />
        </Section>
      </aside>
    </>
  )
}
