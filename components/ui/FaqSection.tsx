import type { ReactNode } from 'react'
import FaqAccordion, { type FaqItem } from './FaqAccordion'
import Heading from './Heading'
import Section from './Section'

type FaqSectionProps = {
  title: ReactNode
  intro?: ReactNode
  items: FaqItem[]
  /** Under the intro, e.g. <Button variant="secondary" href={contactTextHref} className="mt-6">Text {contactPhone}</Button>. */
  action?: ReactNode
  id?: string
}

/**
 * The homepage FAQ block: white section with a top hairline, heading + intro on the left, accordion on the right.
 * Like FaqAccordion it emits no JSON-LD; the page keeps its own StructuredData.
 * (Not the same as components/seo/FaqSection.tsx, the numbered-card FAQ used by the industry pages.)
 */
export default function FaqSection({ title, intro, items, action, id }: FaqSectionProps) {
  return (
    <Section tone="white" border="top" id={id} containerClassName="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <div>
        <Heading level={2} size="section">
          {title}
        </Heading>
        {intro ? <p className="mt-4 max-w-sm text-lg text-body">{intro}</p> : null}
        {action}
      </div>
      <FaqAccordion items={items} />
    </Section>
  )
}
