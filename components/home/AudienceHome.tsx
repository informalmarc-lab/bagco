'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import InkBag from '@/components/home/InkBag'
import SizeLineup, { DISPENSARY_LINEUP, type LineupBag } from '@/components/home/SizeLineup'
import { contactPhone, contactTextHref } from '@/components/siteConfig'

type AudienceKey = 'dispensary' | 'pharmacy' | 'vet'

type Audience = {
  key: AudienceKey
  tab: string
  intro: string
  bagName: string
  bagLines: [string, string]
  mark: 'leaf' | 'cross' | 'paw'
  sizesTitle: string
  moreHref: string
  moreLabel: string
  lineup: LineupBag[]
}

const AUDIENCES: Audience[] = [
  {
    key: 'dispensary',
    tab: 'Dispensaries',
    intro: 'Opaque white paper exit bags, printed with your logo, license number, and required warnings.',
    bagName: 'Your Dispensary',
    mark: 'leaf',
    bagLines: ['123 Main Street, Your Town', 'License #000000'],
    sizesTitle: 'Three sizes cover most dispensaries.',
    moreHref: '/dispensaries',
    moreLabel: 'More about dispensary bags',
    lineup: DISPENSARY_LINEUP,
  },
  {
    key: 'pharmacy',
    tab: 'Pharmacies',
    intro: 'Prescription bags with your pharmacy name and logo, or stock Rx designs with no minimum.',
    bagName: 'Your Pharmacy',
    mark: 'cross',
    bagLines: ['123 Main Street, Your Town', '(555) 555-0100'],
    sizesTitle: 'Three prescription bag sizes.',
    moreHref: '/catalog/pharmacy',
    moreLabel: 'See stock pharmacy bags',
    lineup: [
      { item: '#21', label: 'Pinch bottom', w: 3.5, d: 1.5, h: 10, minimum: 12000, note: 'Single scripts' },
      { item: '#22', label: 'Pinch bottom', w: 4.5, d: 2.25, h: 11, minimum: 12000, note: 'Two or three scripts' },
      { item: '#23', label: 'Pinch bottom', w: 5, d: 2, h: 10, minimum: 12000, note: 'Boxes and bigger fills' },
    ],
  },
  {
    key: 'vet',
    tab: 'Vet clinics',
    intro: 'Medication and carryout bags printed with your clinic name, phone, and logo.',
    bagName: 'Your Clinic',
    mark: 'paw',
    bagLines: ['123 Main Street, Your Town', '(555) 555-0100'],
    sizesTitle: 'Three sizes most clinics use.',
    moreHref: '/catalog/veterinary',
    moreLabel: 'See stock vet bags',
    lineup: [
      { item: '#22', label: 'Pinch bottom', w: 4.5, d: 2.25, h: 11, minimum: 12000, note: 'Pills and liquids' },
      { item: '#12', label: 'Flat', w: 7, d: 0, h: 10, minimum: 12000, note: 'Flea, tick, and boxed meds' },
      { item: '#25', label: 'Square bottom', w: 6, d: 3.5, h: 11, minimum: 6000, note: 'Food samples and supplies' },
    ],
  },
]

const FACTS = [
  { value: 'Since 1955', label: 'Family-made paper bags' },
  { value: 'Made in USA', label: 'Printed in Monroe, NC' },
  { value: '8+ cases', label: 'No freight charge, fuel surcharge only' },
  { value: 'Proof first', label: 'You approve the art before we print' },
]

function isAudienceKey(value: string | null): value is AudienceKey {
  return value === 'dispensary' || value === 'pharmacy' || value === 'vet'
}

export default function AudienceHome() {
  const [key, setKey] = useState<AudienceKey>('dispensary')
  const audience = AUDIENCES.find((item) => item.key === key) ?? AUDIENCES[0]

  // Mailers and ads can link to /?for=pharmacy, /?for=vet, or /?for=dispensary.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('for')
    if (isAudienceKey(requested)) setKey(requested)
  }, [])

  function choose(next: AudienceKey) {
    setKey(next)
    const url = new URL(window.location.href)
    url.searchParams.set('for', next)
    window.history.replaceState(null, '', url)
  }

  return (
    <>
      <section className="edge-serrated bg-[#1E4D2B] text-white">
        <div className="section-container grid items-center gap-10 pb-12 pt-8 md:pb-16 md:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span id="audience-label" className="text-sm font-semibold text-white/70">
                Show bags for
              </span>
              <div role="group" aria-labelledby="audience-label" className="inline-flex gap-1 rounded-lg bg-black/25 p-1">
                {AUDIENCES.map((item) => {
                  const selected = item.key === key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choose(item.key)}
                      className={`min-h-[44px] whitespace-nowrap rounded-md px-3 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-[15px] ${
                        selected ? 'bg-white text-[#1E4D2B]' : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {item.tab}
                    </button>
                  )
                })}
              </div>
            </div>
            <h1
              className="mt-8 font-display text-[2.9rem] font-extrabold leading-[0.94] tracking-[-0.02em] sm:text-6xl md:mt-10 lg:text-[4.75rem]"
              style={{ fontStretch: '78%', color: '#FFFFFF' }}
            >
              Your logo on every bag that leaves the counter.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85" aria-live="polite">
              {audience.intro} Made in Monroe, North Carolina by a family that has been making bags since 1955.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/makeyourquote"
                className="inline-flex min-h-[54px] items-center gap-2 rounded-lg bg-white px-7 text-[17px] font-bold text-[#1E4D2B] shadow-[0_8px_24px_rgba(0,0,0,0.18)] hover:bg-[#F1F1EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get a price
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={contactTextHref}
                className="inline-flex min-h-[54px] items-center rounded-lg border-2 border-white/60 px-7 text-[17px] font-bold text-white hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Text {contactPhone}
              </a>
            </div>
            <p className="mt-5 text-sm text-white/75">Prices online, no sales call needed. Most quotes take 2 minutes.</p>
          </div>
          <InkBag name={audience.bagName} lines={audience.bagLines} mark={audience.mark} />
        </div>

        <div className="border-t border-white/15">
          <dl className="section-container grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:gap-x-10 md:py-8">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-extrabold text-white sm:text-[1.75rem]" style={{ fontStretch: '78%' }}>
                    {fact.value}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-white/75">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-container py-16 md:py-24">
        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2
              className="font-display text-4xl font-extrabold tracking-[-0.01em] text-[#1A1A1A] sm:text-5xl"
              style={{ fontStretch: '78%' }}
            >
              {audience.sizesTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-[#3D3D39]">
              Drawn to scale, so you can see what fits your counter.
            </p>
          </div>
          <Link
            href={audience.moreHref}
            className="font-semibold text-[#1E4D2B] underline decoration-1 underline-offset-4 hover:text-[#1A1A1A]"
          >
            {audience.moreLabel}
          </Link>
        </div>
        <div className="mt-10">
          <SizeLineup lineup={audience.lineup} />
        </div>
      </section>
    </>
  )
}
