import HeroPhoto from '@/components/pages/seo-landing/HeroPhoto'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { ArrowLink, Button, Card, PageHero, Section, SectionHeading, TrustList, type TrustFactKey } from '@/components/ui'

type SeoLandingPageProps = {
  h1: string
  intro: string
  bullets: string[]
  links: Array<{ href: string; label: string }>
  /** Hero photo (an existing bag photo in /public). product = square studio render, photo = real 3:4 photo. */
  image?: { src: string; alt: string; variant?: 'product' | 'photo' }
  /** Verified trust facts to show next to "Talk to Our Team" (components/ui/trustFacts.ts only). */
  trustFacts?: TrustFactKey[]
}

const DEFAULT_TRUST: TrustFactKey[] = ['since1955', 'proofFirst', 'freight', 'recycledPaper']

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

export default function SeoLandingPage({ h1, intro, bullets, links, image, trustFacts = DEFAULT_TRUST }: SeoLandingPageProps) {
  return (
    <div>
      <PageHero
        title={h1}
        lede={intro}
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
        aside={image ? <HeroPhoto src={image.src} alt={image.alt} variant={image.variant ?? 'photo'} /> : undefined}
      />

      <Section aria-label={`${h1} highlights`}>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {bullets.map((bullet) => (
            <Card key={bullet} as="li" className="flex min-w-0 items-start gap-3">
              <CheckIcon />
              <span className="min-w-0 break-words text-lg font-semibold text-ink">{bullet}</span>
            </Card>
          ))}
        </ul>
      </Section>

      <Section tone="white" border="y">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="min-w-0">
            <SectionHeading
              title="Talk to Our Team"
              lede="Share your bag size, quantity, color count, and timeline to receive production options."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/makeyourquote">Get a price</Button>
              <Button variant="secondary" href="/contact">
                Contact Team
              </Button>
            </div>
          </div>
          <Card className="min-w-0 self-start">
            <TrustList facts={trustFacts} />
          </Card>
        </div>

        <nav aria-label="Related pages" className="mt-12 border-t border-line pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <ArrowLink href={link.href} className="min-h-[44px]">
                  {link.label}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </nav>
      </Section>
    </div>
  )
}
