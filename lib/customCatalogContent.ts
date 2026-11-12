import type { CatalogProduct } from '@/lib/catalogProducts'

type CustomProgramTone = {
  headline: string
  shortPitch: string
  bestFor: string
}

const PROGRAM_TONES: Record<string, CustomProgramTone> = {
  FC1C: {
    headline: 'Your logo in one ink color.',
    shortPitch: 'The lowest cost way to put your name on every bag.',
    bestFor: 'Simple logos and first orders.',
  },
  FC2C: {
    headline: 'Two ink colors for the same price as one.',
    shortPitch: 'Room for a second brand color or a bolder logo. Our most ordered print.',
    bestFor: 'Most pharmacies, dispensaries, and shops.',
  },
  FC3C: {
    headline: 'Three ink colors for detailed artwork.',
    shortPitch: 'The fullest look on the counter. Costs about 25% more than 1 or 2 colors.',
    bestFor: 'Logos with three colors or fine detail.',
  },
}

const BASE_CUSTOM_RULES = [
  '4 case minimum for each custom bag program',
  'Standard lead time is about 4 weeks after proof approval',
  '$75 art and plate fee applies to initial orders and proof changes',
  'Back and gusset printing may require additional setup fees',
  'Free freight to commercial addresses on orders of 8 cases or more',
  'Orders under 8 total cases ship at standard UPS rates',
]

const BASE_CUSTOM_FEATURES = [
  'Printing available on the front, back, and gussets',
  '30-50# machine-finished paper',
  'Pinch-bottom with gusset and flat-bottom style options',
  'We follow up within 24 hours of your quote request',
]

function getColorCount(product: CatalogProduct): string {
  const colorOption = product.colorOptions[0] || ''
  const match = colorOption.match(/(\d+)-Color/i)
  return match?.[1] || 'Custom'
}

export function getCustomProgramContent(product: CatalogProduct) {
  const tone = PROGRAM_TONES[product.sku] || {
    headline: 'Your logo printed on white paper bags.',
    shortPitch: 'Pick a size and we send a digital proof before anything prints.',
    bestFor: 'Stores that want their name on every bag.',
  }

  return {
    ...tone,
    printLabel: `${getColorCount(product)} stock color${getColorCount(product) === '1' ? '' : 's'} included`,
    features: [
      `${getColorCount(product)}-color custom print program`,
      ...BASE_CUSTOM_FEATURES,
    ],
    rules: BASE_CUSTOM_RULES,
  }
}

export const CUSTOM_ORDER_STEPS = [
  { title: 'Get a price', detail: 'Pick a size, quantity, and number of colors. The quote tool shows your price right away.' },
  { title: 'Send your logo', detail: 'Email whatever you have. We turn it into print-ready art and send you a digital proof.' },
  { title: 'Approve the proof', detail: 'Nothing prints until you sign off on the proof.' },
  { title: 'We print and ship', detail: 'Your bags go on press in Monroe, NC and ship to your door.' },
]

export const CUSTOM_PROOF_POINTS = [
  { value: '4 cases', label: 'Minimum order per size' },
  { value: '$75', label: 'One-time art and plate fee' },
  { value: '8+ cases', label: 'Free freight to commercial addresses' },
  { value: 'About 4 weeks', label: 'After you approve the proof' },
]
