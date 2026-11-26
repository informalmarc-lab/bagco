import type { ReactNode } from 'react'
import { FaqAccordion, Section, SectionHeading } from '@/components/ui'
import type { FaqItem } from '@/lib/seo/structuredData'

type FaqSectionProps = {
  title: string
  intro?: string
  items: FaqItem[]
  /** cream (default) or white, so the caller keeps sections alternating. */
  tone?: 'cream' | 'white'
  /** Optional content under the accordion (usually a <Callout>). */
  children?: ReactNode
}

/**
 * FAQ block for the SEO templates in the homepage pattern: heading on the left, native <details> accordion on the right.
 * Emits NO JSON-LD (it never did). Pages that need FAQPage schema render their own <StructuredData>.
 */
export default function FaqSection({ title, intro, items, tone = 'cream', children }: FaqSectionProps) {
  return (
    <Section tone={tone} border={tone === 'white' ? 'y' : 'none'}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading title={title} lede={intro} className="min-w-0" />
        <FaqAccordion items={items} className="min-w-0" />
      </div>
      {children}
    </Section>
  )
}
