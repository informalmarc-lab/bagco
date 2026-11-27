'use client'

/* eslint-disable react/no-unescaped-entities */

import { Fragment, useEffect, useRef, useState, type RefObject } from 'react'
import {
  Button,
  CARD_BASE,
  Eyebrow,
  FaqAccordion,
  Heading,
  PageHero,
  SpecList,
  TrustList,
  cx,
} from '@/components/ui'

type RevealHook<T extends HTMLElement> = {
  ref: RefObject<T>
  isVisible: boolean
}

function useRevealOnScroll<T extends HTMLElement>(threshold = 0.24): RevealHook<T> {
  const ref = useRef<T>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isVisible || !ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -10% 0px' },
    )

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [isVisible, threshold])

  return { ref, isVisible }
}

/**
 * Content is always visible (no opacity-0 before JS runs). The scroll reveal only adds a short upward
 * slide, and only for people who have not asked for reduced motion.
 */
function rise(isVisible: boolean) {
  return cx(
    'motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out',
    !isVisible && 'motion-safe:md:translate-y-6',
  )
}

function RevealWords({ text, isVisible, startDelay = 0 }: { text: string; isVisible: boolean; startDelay?: number }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className={cx(
              'inline-block motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out',
              !isVisible && 'motion-safe:md:translate-y-3',
            )}
            style={{ transitionDelay: `${startDelay + index * 55}ms` }}
          >
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </>
  )
}

function WordReveal({
  text,
  isVisible,
  className,
  startDelay = 0,
  tone = 'ink',
}: {
  text: string
  isVisible: boolean
  className?: string
  startDelay?: number
  tone?: 'ink' | 'white'
}) {
  return (
    <Heading level={2} size="section" tone={tone} className={className}>
      <RevealWords text={text} isVisible={isVisible} startDelay={startDelay} />
    </Heading>
  )
}

type Pillar = {
  kicker: string
  title: string
  body: string
  icon: React.ReactNode
}

const pillars: Pillar[] = [
  {
    kicker: 'Blind Shipping',
    title: 'Your Brand. Always.',
    body:
      "Every package that leaves our facility carries your name, not ours. Your customers see only you — we're the silent partner making it happen. No BagSupplyCo branding, no inserts, no indication of origin. Just your brand, delivered.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-brand" aria-hidden="true">
        <path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9.4 12.2 11 13.8l3.8-3.8" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    kicker: 'Same-Day Fulfillment',
    title: 'In Stock Today. Out the Door Today.',
    body:
      "All in-stock inventory ships the same business day when orders are placed before the 2pm ET cutoff. Your customers get fast delivery, and you get a reputation for reliability you didn't have to build from scratch. We treat your deadlines like our own.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-brand" aria-hidden="true">
        <path d="M13 2 5.5 13h5l-1 9L18.5 11h-5L13 2Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    kicker: 'No Minimums. No Pressure.',
    title: 'Order What You Need, When You Need It.',
    body:
      "We don't lock you into rigid order minimums. Whether you're fulfilling one order or a hundred, we scale with you — no commitments, no penalties, no awkward conversations about volume. Grow at your pace.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-brand" aria-hidden="true">
        <path d="M7 7c-2.2 0-4 1.8-4 4s1.8 4 4 4h10" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
        <path d="m14 12 3 3 3-3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        <path d="M17 17c2.2 0 4-1.8 4-4s-1.8-4-4-4H7" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
        <path d="m10 12-3-3-3 3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    kicker: 'Custom & White-Label',
    title: 'Make It Yours, Down to the Bag.',
    body:
      'Want to offer your customers custom-printed bags under your own brand? We handle the full print production and ship directly to your customer. Custom orders are production-ready in 2–3 weeks after proof approval. Setup fee is a one-time $75 for new accounts.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-brand" aria-hidden="true">
        <path d="m4 20 4.2-1 10-10a1.7 1.7 0 0 0 0-2.4l-.8-.8a1.7 1.7 0 0 0-2.4 0l-10 10L4 20Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
        <path d="m13.5 6.5 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
      </svg>
    ),
  },
]

const industries = [
  'Pharmacies',
  'Dispensaries & Smoke Shops',
  'Veterinary Clinics',
  'Wineries & Breweries',
  'Event Companies',
  'Retail Stores',
  'E-Commerce Brands',
  'Anyone who needs bags',
]

const stats = [
  {
    number: 'Same-Day',
    label: 'In-stock orders ship the day you place them',
  },
  {
    number: '2–3 Weeks',
    label: 'Custom printed orders, after proof approval',
  },
  {
    number: '100% Blind',
    label: 'Every shipment leaves without our name on it',
  },
]

const workflowSteps = [
  {
    title: 'Apply',
    copy:
      "Reach out and tell us about your business and what you sell. We'll confirm you're a good fit, walk you through our catalog, and get your account set up — usually within one business day.",
  },
  {
    title: 'List Our Products',
    copy:
      "Add our products to your store, your quote tool, or your sales process. We'll provide full specs, dimensions, case quantities, and product photography on request. No exclusivity requirements.",
  },
  {
    title: 'We Fulfill, You Profit',
    copy:
      'When an order comes in, forward it to us. We pick, pack, and ship it under your brand — same day for stock items, 2–3 weeks after proof approval for custom. You invoice your customer at your margin. We never contact them directly.',
  },
]

const shippingCards = [
  {
    headline: "8 Cases or More? Shipping's on Us.",
    body:
      "Orders of 8 cases or more ship with only a fuel surcharge applied — no base freight charge. The surcharge is a small percentage of your order total based on UPS zone distance, keeping costs predictable no matter where your customer is.",
  },
  {
    headline: 'Zone-Based Fuel Surcharge',
    body:
      'For qualifying orders, a fuel surcharge (FSC) is calculated as a percentage of the order total based on the UPS delivery zone:',
  },
  {
    headline: 'Smaller Orders Ship UPS Ground',
    body:
      "Orders under 8 cases ship UPS Ground with actual freight added to the invoice. For most drop ship partners placing regular orders, hitting the 8-case threshold is easy — and we'll help you structure orders to get there.",
  },
  {
    headline: 'High Volume? We Handle LTL Too.',
    body:
      'For large orders shipping on pallets, flat-rate LTL freight pricing is available. Contact us directly for pallet rates. We can also ship on your existing UPS, FedEx, or preferred carrier account if that works better for your operation.',
  },
] as const

const fuelSurchargeZones = [
  { label: 'Zones 2–3', value: '5% FSC' },
  { label: 'Zones 4–6', value: '7.5% FSC' },
  { label: 'Zones 7–8', value: '10% FSC' },
] as const

const faqs = [
  {
    question: 'Will my customers ever see BagSupplyCo branding on the shipment?',
    answer:
      'Never. Every order ships completely blind — no BagSupplyCo branding, no inserts, no return address referencing us. Your customers see only your brand, start to finish.',
  },
  {
    question: 'How fast do orders ship?',
    answer:
      'All in-stock orders ship same day, Monday through Friday. Custom printed orders are ready in 2–3 weeks after proof approval (the holiday season can run longer).',
  },
  {
    question: 'Is there a minimum monthly order volume to stay active as a drop ship partner?',
    answer: "No. We don't require minimum monthly volumes. Order what you need, when you need it.",
  },
  {
    question: 'Can I see the products before I start listing them?',
    answer:
      "Yes — we'll send you professional product photos and full specs for everything in our catalog so you can list accurately before your first order.",
  },
  {
    question: 'How do I get started?',
    answer:
      "Fill out our drop ship partner form and email it to dropship@bagsupplyco.com. We'll follow up within one business day to get your account set up.",
  },
] as const

export default function DropShipPartnerLanding() {
  const [heroVisible, setHeroVisible] = useState(false)
  const [timelineStep, setTimelineStep] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)

  const sectionPromise = useRevealOnScroll<HTMLElement>()
  const sectionPillars = useRevealOnScroll<HTMLElement>()
  const sectionIndustries = useRevealOnScroll<HTMLElement>()
  const sectionTimeline = useRevealOnScroll<HTMLElement>()
  const sectionShipping = useRevealOnScroll<HTMLElement>()
  const sectionTrust = useRevealOnScroll<HTMLElement>()
  const sectionFaq = useRevealOnScroll<HTMLElement>()
  const sectionCta = useRevealOnScroll<HTMLElement>()

  useEffect(() => {
    const id = window.setTimeout(() => setHeroVisible(true), 120)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!sectionTimeline.isVisible || timelineStep > 0) return
    const timers = [
      window.setTimeout(() => setTimelineStep(1), 120),
      window.setTimeout(() => setTimelineStep(2), 560),
      window.setTimeout(() => setTimelineStep(3), 1020),
    ]
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [sectionTimeline.isVisible, timelineStep])

  useEffect(() => {
    const onScroll = () => setHasScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div>
      <div className="relative">
        <PageHero
          eyebrow="Drop Ship Partner Program"
          title={<RevealWords text="You Sell. We Ship. Your Brand Gets the Credit." isVisible={heroVisible} />}
          lede="BagSupplyCo powers drop ship programs for pharmacies, dispensaries, veterinary clinics, wineries, event companies, and retailers of every kind — completely behind the scenes."
          actions={
            <>
              {/* Plain <a>: this is an API route that returns the application file, not a page. */}
              <a href="/api/partners/dropship-application" className="btn-primary min-h-[54px] px-7 text-[17px]">
                Download Partner Application
              </a>
              <Button size="lg" variant="secondary" href="mailto:dropship@bagsupplyco.com">
                dropship@bagsupplyco.com
              </Button>
            </>
          }
          note={
            <>
              {/* Unverified claim kept from the existing copy; see .redesign-notes/industry.md. */}
              Trusted by pharmacies, dispensaries, veterinary clinics, and retailers across 40+ states. No contracts.
              No minimums. No complexity. Just a supplier that shows up for you every time.
            </>
          }
        />
        {/* Scroll cue (decorative; logic kept from the original). Desktop only so it never overlaps the hero copy,
            and it only bounces for motion-safe users. */}
        <div
          aria-hidden="true"
          className={cx(
            'pointer-events-none absolute bottom-2 left-1/2 hidden -translate-x-1/2 text-center text-white transition-opacity duration-300 motion-reduce:transition-none lg:block [html.a11y-high-contrast_&]:text-ink',
            hasScrolled ? 'opacity-0' : 'opacity-70 motion-safe:animate-bounce [html.a11y-reduce-motion_&]:animate-none',
          )}
        >
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em]">Scroll</p>
          <div className="mx-auto mt-1 h-8 w-5 rounded-full border border-current p-1">
            <span className="block h-2 w-2 rounded-full bg-current" />
          </div>
        </div>
      </div>

      <section ref={sectionPromise.ref}>
        <div className="section-container grid grid-cols-1 gap-8 py-16 md:grid-cols-2 md:gap-14 md:py-24">
          <WordReveal
            text="We handle everything. You stay focused on growth."
            isVisible={sectionPromise.isVisible}
          />
          <div className={cx('max-w-2xl space-y-4 text-lg text-body', rise(sectionPromise.isVisible))}>
            <p>
              When you partner with BagSupplyCo as a drop shipper, your customers never know we exist. Every order
              ships in your name, under your brand, with zero fulfillment overhead on your end. We&apos;ve built our
              entire operation around making our partners look exceptional.
            </p>
            <p>
              Most suppliers make you chase them. We built our fulfillment process specifically for resellers who
              need speed, consistency, and zero drama. Same-day shipping on stock. Blind labels on every box. A
              real person on the other end of the phone.
            </p>
          </div>
        </div>
      </section>

      <section ref={sectionPillars.ref} className="border-y border-line bg-white">
        <div className="section-container py-16 md:py-24">
          <WordReveal text="Four Pillars" isVisible={sectionPillars.isVisible} />
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <li
                key={pillar.title}
                className={cx(CARD_BASE, 'p-5 sm:p-6 md:p-7', rise(sectionPillars.isVisible))}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-button bg-tint-brand">
                  {pillar.icon}
                </div>
                <Eyebrow tone="brand" className="mt-4">
                  {pillar.kicker}
                </Eyebrow>
                <Heading level={3} size="step" className="mt-2">
                  {pillar.title}
                </Heading>
                <p className="mt-3 text-body">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section ref={sectionIndustries.ref}>
        <div className="section-container py-16 md:py-24">
          <WordReveal text="Built for the industries that need it most." isVisible={sectionIndustries.isVisible} />
          <p className="mt-4 max-w-2xl text-lg font-semibold text-ink">
            If your customers carry things out, we have a bag for them.
          </p>
          <p className="mt-3 max-w-2xl text-lg text-body">
            We&apos;ve fulfilled orders for some of the most regulated and detail-oriented industries in the country. If
            presentation matters to your customers, it matters to us.
          </p>
          <ul className={cx('mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4', rise(sectionIndustries.isVisible))}>
            {industries.map((industry) => (
              <li
                key={industry}
                className={cx(
                  'flex min-h-[56px] items-center rounded-button border bg-white px-4 py-3 font-semibold',
                  industry === 'Anyone who needs bags' ? 'border-brand italic text-brand' : 'border-line text-ink',
                )}
              >
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section ref={sectionTimeline.ref} className="border-y border-line bg-white">
        <div className="section-container py-16 md:py-24">
          <WordReveal text="Simple by design." isVisible={sectionTimeline.isVisible} />
          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {workflowSteps.map((step, index) => (
              <li key={step.title} className={cx('border-t-2 border-ink pt-5', rise(timelineStep >= index + 1))}>
                <span className="font-display text-6xl font-extrabold text-brand" style={{ fontStretch: '78%' }}>
                  <span className="sr-only">Step </span>
                  {index + 1}
                </span>
                <Heading level={3} size="step" className="mt-3">
                  {step.title}
                </Heading>
                <p className="mt-2 max-w-sm text-body">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section ref={sectionShipping.ref}>
        <div className="section-container py-16 md:py-24">
          <Eyebrow tone="brand">Shipping That Works Around Your Business</Eyebrow>
          <WordReveal
            text="Transparent shipping. No surprises on your invoice."
            isVisible={sectionShipping.isVisible}
            className="mt-3"
          />
          <p className="mt-4 max-w-2xl text-lg text-body">
            We keep our shipping simple and predictable so you can build accurate margins into every drop ship order
            before you ever send it to us.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {shippingCards.map((card, index) => (
              <li
                key={card.headline}
                className={cx(CARD_BASE, 'p-5 sm:p-6 md:p-7', rise(sectionShipping.isVisible))}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Heading level={3} size="step">
                  {card.headline}
                </Heading>
                <p className="mt-3 text-body">{card.body}</p>

                {card.headline === 'Zone-Based Fuel Surcharge' && (
                  <>
                    <SpecList
                      className="mt-5 text-base"
                      rows={fuelSurchargeZones.map((zone) => ({ label: zone.label, value: zone.value }))}
                    />
                    <p className="mt-4 text-sm text-muted-text">
                      FSC rates reflect UPS pricing and are subject to change based on current fuel indexes.
                    </p>
                  </>
                )}
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-2xl text-body">
            We can ship on your UPS, FedEx, or preferred carrier account — just let us know when you set up your
            partner account.
          </p>
        </div>
      </section>

      <section ref={sectionTrust.ref} className="border-y border-line bg-white">
        <div className="section-container py-16 md:py-24">
          <WordReveal text="A supplier worth trusting." isVisible={sectionTrust.isVisible} />
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {stats.map((stat, index) => (
              <li
                key={stat.number}
                className={cx(CARD_BASE, 'p-5 sm:p-6', rise(sectionTrust.isVisible))}
                style={{ transitionDelay: `${index * 160}ms` }}
              >
                <p className="font-display text-4xl font-extrabold text-brand sm:text-5xl" style={{ fontStretch: '78%' }}>
                  {stat.number}
                </p>
                <p className="mt-2 text-body">{stat.label}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
            <div className="max-w-2xl space-y-4 text-lg text-body">
              <p>
                We&apos;re a family-owned supplier. We don&apos;t treat partners like ticket numbers. When you reach out, you
                talk to a real person who knows your account, knows your products, and is invested in making your
                program succeed.
              </p>
              <p>
                We&apos;ve shipped for pharmacies across the Southeast, dispensaries from coast to coast, veterinary
                groups, event production companies, and boutique retailers who needed a quiet, reliable partner. We
                don&apos;t compete with our resellers. We exist to make them look good.
              </p>
            </div>
            {/* TODO(social-proof): partner testimonials or named reseller logos would fit here once the owner provides real ones. */}
            <TrustList facts={['since1955', 'blindDropship', 'proofFirst', 'freight']} className="self-start" />
          </div>
        </div>
      </section>

      <section ref={sectionFaq.ref}>
        <div className="section-container grid grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <WordReveal text="Common Questions" isVisible={sectionFaq.isVisible} />
          <FaqAccordion
            className={rise(sectionFaq.isVisible)}
            items={faqs.map((item) => ({ question: item.question, answer: item.answer }))}
          />
        </div>
      </section>

      <section ref={sectionCta.ref} className="border-t border-line bg-white">
        <div className="section-container grid grid-cols-1 gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div className="min-w-0">
            <WordReveal text="Ready to start shipping under your brand?" isVisible={sectionCta.isVisible} />
            <p className="mt-4 max-w-2xl text-lg font-semibold text-ink">
              Reach out to our drop ship team and let&apos;s talk about what a partnership looks like for your business.
            </p>
            <div className="mt-4 max-w-2xl space-y-3 text-body">
              <p>
                Most partners are up and running within 48 hours of their first conversation. There&apos;s no lengthy
                approval process — just a quick call or email to make sure we're aligned.
              </p>
              <p>
                We onboard new drop ship partners on a rolling basis — reach out early to get your account set up
                before your next selling season.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/api/partners/dropship-application" className="btn-primary">
                Download Partner Application
              </a>
            </div>
          </div>

          <div className={cx('grid min-w-0 grid-cols-1 gap-4 self-start', rise(sectionCta.isVisible))}>
            <div className={cx(CARD_BASE, 'p-5 sm:p-6')}>
              <Eyebrow tone="muted">General Inquiries</Eyebrow>
              <p className="mt-3 text-sm font-semibold text-body">Drop Ship Team</p>
              <a
                href="mailto:dropship@bagsupplyco.com"
                className="mt-1 inline-block break-all text-lg font-bold text-brand underline underline-offset-4 hover:text-ink"
              >
                dropship@bagsupplyco.com
              </a>
            </div>
            <div className={cx(CARD_BASE, 'p-5 sm:p-6')}>
              <Eyebrow tone="muted">Direct Contact</Eyebrow>
              <p className="mt-3 text-sm font-semibold text-body">Marc Castella, BagSupplyCo</p>
              <a
                href="mailto:Marc.Castella@bagsupplyco.com"
                className="mt-1 block break-all text-lg font-bold text-brand underline underline-offset-4 hover:text-ink"
              >
                Marc.Castella@bagsupplyco.com
              </a>
              <a
                href="tel:+17048629256"
                className="mt-1 block font-bold text-brand underline underline-offset-4 hover:text-ink"
              >
                (704) 862-9256
              </a>
            </div>
          </div>

          <p className="text-sm text-muted-text lg:col-span-2">
            Serving pharmacies, dispensaries, vet clinics, wineries, event companies, and retailers nationwide from
            Monroe, NC.
          </p>
        </div>
      </section>
    </div>
  )
}
