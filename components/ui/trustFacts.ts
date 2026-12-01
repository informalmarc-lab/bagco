/**
 * The ONLY trust facts the site may state. They are verified with the owner.
 *
 * Do not add, reword, round up or embellish these, and never invent testimonials, ratings, review counts,
 * customer logos, awards or other stats anywhere on the site. If a page needs a new fact, ask the owner
 * first and add it here once it is confirmed.
 */
export const TRUST_FACTS = {
  since1955: 'Family bag makers since 1955 (NC and NJ)',
  customersServed: 'About 700 NJ and 500 NY pharmacies and vet clinics served',
  recycledPaper: '45% post-consumer recycled paper (meets NJ 40% law)',
  proofFirst: 'Proof approval before anything prints',
  freight: 'No freight charge on 8+ cases (fuel surcharge only)',
  sameDayStock: 'Blank stock bags ship same day if ordered before 2pm ET',
  blindDropship: 'Blind dropship available',
  madeInUsa: 'All bags made in the USA',
} as const

export type TrustFactKey = keyof typeof TRUST_FACTS

/** Default display order. */
export const TRUST_FACT_KEYS: TrustFactKey[] = [
  'since1955',
  'customersServed',
  'recycledPaper',
  'proofFirst',
  'freight',
  'sameDayStock',
  'blindDropship',
]
