'use client'

import { useMemo, useRef, useState } from 'react'
import { CARD_BASE, CARD_LINK, Eyebrow, Heading, Section, SectionHeading, SmartLink, cx } from '@/components/ui'

type IndustryPanel = {
  id: string
  title: string
  subtitle: string
  examples: string
  facts: string[]
  catalogs: { label: string; href: string; note: string }[]
  leadTime: string
}

const INDUSTRIES: IndustryPanel[] = [
  {
    id: 'dispensaries',
    title: 'Dispensaries',
    subtitle: 'White paper exit bags for cannabis retail checkout',
    examples: 'Single-location dispensaries · Multi-location operators · Delivery services',
    facts: [
      'White paper exit bags, stock or custom printed with your logo, phone, website and license number.',
      'Stock programs ship same day if ordered before 2pm ET. When you run low mid-shift, you\'re not waiting a week.',
      'Exit bag rules vary by state, so confirm your state\'s current requirements before you order. We don\'t claim our bags meet any state\'s cannabis packaging rules.',
      'Start with stock while your volume stabilizes, then move to custom print when the reorder pattern is predictable.',
    ],
    catalogs: [
      { label: 'Dispensary Bags', href: '/dispensaries', note: 'Exit bags + carryout' },
      { label: 'Custom Printed', href: '/catalog/custom', note: '1 to 3 colors, your logo' },
    ],
    leadTime: 'Stock: same day if ordered before 2pm ET · Custom print: 2–3 weeks after proof approval',
  },
  {
    id: 'pharmacies',
    title: 'Pharmacies',
    subtitle: 'Stock and custom paper bags for independent and group pharmacy operations',
    examples: 'Independent pharmacies · Multi-location groups · Clinic-adjacent retail',
    facts: [
      'GS and TY stock designs have been the standard pharmacy bag for years — eight size options, consistent quality, case pricing.',
      'Custom 1-, 2-, and 3-color print programs let your bags carry the pharmacy name instead of a generic design.',
      'We help you set a reorder cadence so you\'re not scrambling when a case runs out mid-week.',
      'Plastic GS options available for larger prescription handoffs where paper isn\'t the right fit.',
    ],
    catalogs: [
      { label: 'Pharmacy Catalog', href: '/catalog/pharmacy', note: 'GS, TY, Plastic GS' },
      { label: 'Custom Print', href: '/catalog/custom', note: '1/2/3 color programs' },
      { label: 'Veterinary Bags', href: '/catalog/veterinary', note: 'If you carry pet meds' },
    ],
    leadTime: 'Stock: same day if ordered before 2pm ET · Custom print: 2–3 weeks after proof approval',
  },
  {
    id: 'veterinary',
    title: 'Veterinary',
    subtitle: 'Consistent bag programs for veterinary clinics and animal care practices',
    examples: 'Veterinary clinics · Pet hospitals · Animal care groups',
    facts: [
      'VB1, VB2, and VB6 stock designs cover the size range from small-med dispensing bags to larger take-home carryout.',
      'Same-day stock shipping before 2pm ET means a busy practice isn\'t waiting on packaging between patient visits.',
      'Custom print adds clinic branding to every bag that leaves the exam room — useful for multi-location groups.',
      'Order minimums and case pricing are the same structure as the pharmacy program — no different process to learn.',
    ],
    catalogs: [
      { label: 'Veterinary Catalog', href: '/catalog/veterinary', note: 'VB1, VB2, VB6 stock' },
      { label: 'Custom Print', href: '/catalog/custom', note: '1/2/3 color programs' },
      { label: 'Pharmacy Bags', href: '/catalog/pharmacy', note: 'Similar size range' },
    ],
    leadTime: 'Stock: same day if ordered before 2pm ET · Custom print: 2–3 weeks after proof approval',
  },
  {
    id: 'custom-bags',
    title: 'Custom Bags',
    subtitle: 'Branded paper bag programs with guided artwork, sizing, and reorder planning',
    examples: 'Single-location brands · Multi-location operators · Distributor private-label programs',
    facts: [
      '1-color, 2-color, and 3-color print options — choose based on how much of the bag surface you want to brand.',
      'We handle artwork coordination: send us your logo and we walk through sizing, ink placement, and proof review.',
      'Lead time is 2–3 weeks after proof approval (the holiday season can run longer). We state this up front so production planning isn\'t a surprise.',
      'Reorder programs mean your second order is faster than your first — same proof, same specs, no restart.',
    ],
    catalogs: [
      { label: 'Custom Bags Catalog', href: '/catalog/custom', note: '1/2/3 color programs' },
      { label: 'Pharmacy Custom', href: '/industries/pharmacies', note: 'Pharmacy-specific sizing' },
      { label: 'Request a Sample', href: '/request-sample', note: 'See print quality first' },
    ],
    leadTime: 'Custom print: 2–3 weeks after proof approval · Reorders faster with same specs',
  },
]

function Icon({ id }: { id: string }) {
  if (id === 'dispensaries') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3L4 7v5c0 4.4 3.4 8.5 8 9.5 4.6-1 8-5.1 8-9.5V7l-8-4z" />
      </svg>
    )
  }
  if (id === 'pharmacies') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 5v14M5 12h14" />
        <rect x="4" y="4" width="16" height="16" rx="2" />
      </svg>
    )
  }
  if (id === 'veterinary') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="7.5" cy="9" r="1.2" />
        <circle cx="12" cy="7.5" r="1.2" />
        <circle cx="16.5" cy="9" r="1.2" />
        <path d="M8.2 15.4c0-2.1 1.7-3.8 3.8-3.8s3.8 1.7 3.8 3.8c0 1.7-1.3 2.8-3.8 2.8s-3.8-1.1-3.8-2.8z" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="6" width="16" height="14" rx="2" />
      <path d="M9 6V4h6v2" />
    </svg>
  )
}

export default function IndustrySolutionsSection() {
  const [activeId, setActiveId] = useState<string>('dispensaries')
  const panelRef = useRef<HTMLDivElement | null>(null)
  const active = useMemo(
    () => INDUSTRIES.find((industry) => industry.id === activeId) ?? INDUSTRIES[0],
    [activeId],
  )

  return (
    <Section id="industry-solutions" tone="white" border="top">
      <SectionHeading
        title="What each industry orders"
        lede="Pick one to see the bags, lead times, and catalogs that fit."
      />

      <div
        className="mt-10 inline-flex max-w-full flex-wrap gap-1 rounded-lg border border-line bg-surface-cream p-1"
        role="group"
        aria-label="Choose an industry"
      >
        {INDUSTRIES.map((industry) => {
          const isActive = industry.id === activeId
          return (
            <button
              key={industry.id}
              type="button"
              aria-pressed={isActive}
              aria-controls="industry-solutions-panel"
              onClick={() => setActiveId(industry.id)}
              className={cx(
                'inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md px-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 sm:text-[15px]',
                isActive ? 'bg-brand text-white' : 'text-ink hover:bg-tint-strong',
              )}
            >
              <Icon id={industry.id} />
              {industry.title}
            </button>
          )
        })}
      </div>

      <div
        ref={panelRef}
        id="industry-solutions-panel"
        aria-live="polite"
        className={cx(CARD_BASE, 'mt-5 overflow-hidden p-5 sm:p-6 md:p-8')}
      >
        <div key={active.id} className="industry-panel">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <Heading level={3} size="card">
                {active.title}
              </Heading>
              <p className="mt-1 text-sm text-muted-text">{active.examples}</p>
            </div>
            <p className="max-w-full rounded-button bg-tint-brand px-3 py-1.5 text-sm font-semibold text-brand">
              {active.leadTime}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
            <ul className="space-y-4">
              {active.facts.map((fact) => (
                <li key={fact} className="flex gap-3 leading-7 text-body">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span className="min-w-0">{fact}</span>
                </li>
              ))}
            </ul>

            <div className="min-w-0 space-y-2">
              <Eyebrow tone="muted">Catalogs</Eyebrow>
              {active.catalogs.map((catalog) => (
                <SmartLink
                  key={catalog.href}
                  href={catalog.href}
                  className={cx(
                    CARD_LINK,
                    'flex min-h-[48px] items-center justify-between gap-3 rounded-button border border-line bg-white px-4 py-3',
                  )}
                >
                  <span className="text-sm font-bold text-brand">{catalog.label}</span>
                  <span className="text-right text-xs text-muted-text">{catalog.note}</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
