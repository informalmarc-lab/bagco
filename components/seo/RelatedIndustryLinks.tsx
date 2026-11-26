import type { ReactNode } from 'react'
import { ArrowLabel, Card, Section, SectionHeading } from '@/components/ui'

type RelatedIndustryLink = {
  href: string
  label: string
  description: string
}

type RelatedIndustryLinksProps = {
  title: string
  intro: string
  links: RelatedIndustryLink[]
  /** Optional closing content under the cards (usually a <Callout> to /makeyourquote). */
  children?: ReactNode
  /** white (default, hairline on top) or cream, so pages can keep sections alternating. */
  tone?: 'white' | 'cream'
}

/** "Related pages" link cards in the homepage pattern: white section, hairline on top, flat cards with an arrow label. */
export default function RelatedIndustryLinks({
  title,
  intro,
  links,
  children,
  tone = 'white',
}: RelatedIndustryLinksProps) {
  return (
    <Section tone={tone} border={tone === 'white' ? 'top' : 'none'}>
      <SectionHeading title={title} lede={intro} />
      <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <Card key={link.href} as="li" href={link.href} className="flex flex-col">
            <h3 className="text-2xl text-ink">{link.label}</h3>
            <p className="mt-2 text-body">{link.description}</p>
            <ArrowLabel className="mt-auto pt-5">View</ArrowLabel>
          </Card>
        ))}
      </ul>
      {children}
    </Section>
  )
}
