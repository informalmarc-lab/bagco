'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  DISCLAIMER,
  getFreight,
  getLeadTime,
  getPlateFees,
  getSubtotal,
  money,
  quantityTiers,
  quoteCategories,
  quoteProducts,
} from '@/lib/makeYourQuote/calculate'
import { trackQuoteEvent } from '@/lib/makeYourQuote/analytics'
import { type PrintSides, type QuoteCategory, type QuoteProduct } from '@/lib/makeYourQuote/types'
import { Heading, PageHero } from '@/components/ui'
import { HoneypotField, TurnstileWidget, type TurnstileHandle } from '@/components/QuoteSpamGuard'

type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6

const stepLabels = ['Category', 'Product', 'Quantity', 'Print', 'Contact', 'Review']
const stepDescriptions = [
  'Choose the bag family that matches the order.',
  'Pick the exact item and size.',
  'Select the run size and case count.',
  'Confirm print colors and sides.',
  'Add contact and delivery details.',
  'Review the estimate before sending.',
]
const categoryDescriptions: Record<QuoteCategory, string> = {
  'Prescription Bags': 'Compact paper bags for pharmacy counters and medication handoff.',
  'Flat & Gusset Bags': 'Reliable everyday paper formats for retail, pharmacy, and service counters.',
  'SOS Grocery Bags': 'Heavy paper bags with more depth for larger counter orders.',
  'Plastic Bags': 'Stock poly options for quick replenishment and straightforward ordering.',
}

const customRenderItems = new Set(['12', '14', '15', '21', '22', '23', '25', '26', '28'])

// One representative bag per category, so the first step shows what each family looks like.
const categoryImages = Object.fromEntries(
  quoteCategories.map((name) => {
    const first = quoteProducts.find((item) => item.category === name)
    return [name, first ? getConfiguredImage(first, 1) : '']
  }),
) as Record<QuoteCategory, string>
const categorySizes = Object.fromEntries(
  quoteCategories.map((name) => [
    name,
    `Sizes ${quoteProducts.filter((item) => item.category === name).map((item) => item.item).join(', ')}`,
  ]),
) as Record<QuoteCategory, string>

const screenVariants = {
  initial: (direction: number) => ({ opacity: 0, x: direction > 0 ? 22 : -22 }),
  animate: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction > 0 ? -18 : 18 }),
}

const itemVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
}

const trustItems = [
  'Made in Monroe, NC',
  'Family-made since 1955',
  'Digital proof before printing',
  'No freight charge on 8+ cases',
]

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ')
}

function getConfiguredImage(product: QuoteProduct, colorCount: 1 | 2 | 3): string {
  const itemNumber = product.item.replace(/\D/g, '')
  if (product.customPrintable && customRenderItems.has(itemNumber)) {
    return `/catalog/custom/${colorCount}-color/CBC-${itemNumber}-FC${colorCount}C.webp`
  }
  return product.image
}

function getConfiguredProduct(product: QuoteProduct, colorCount: 1 | 2 | 3): QuoteProduct {
  return {
    ...product,
    image: getConfiguredImage(product, colorCount),
  }
}

function TrustIcon({ index }: { index: number }) {
  const icons = [
    <path key="usa" d="M4 7h16M4 12h16M4 17h16M7 4v16" />,
    <path key="speed" d="M12 7v5l3 2M5 12a7 7 0 1 0 2.1-5" />,
    <path key="print" d="M7 8V5h10v3M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v5H7z" />,
    <path key="trusted" d="M12 3 5 6v5c0 4.1 2.8 7.9 7 9 4.2-1.1 7-4.9 7-9V6zM9 12l2 2 4-5" />,
  ]

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[index]}
    </svg>
  )
}

function CountUpMoney({ value, fallback, className }: { value: number | null; fallback: string; className?: string }) {
  const [display, setDisplay] = useState(value ?? 0)
  const previousValue = useRef(value ?? 0)

  useEffect(() => {
    if (value === null) return
    const from = previousValue.current
    const to = value
    const startedAt = performance.now()
    const duration = 720
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(from + (to - from) * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
      else previousValue.current = to
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  if (value === null) return <span className={className}>{fallback}</span>
  return <span className={className}>{money(display)}</span>
}

function ProductVisual({
  product,
  priority = false,
  reduceMotion = false,
  compact = false,
}: {
  product: QuoteProduct
  priority?: boolean
  reduceMotion?: boolean | null
  compact?: boolean
}) {
  if (product.image) {
    return (
      <motion.div
        layout
        whileHover={reduceMotion ? undefined : { y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.99 }}
        className={classNames('relative w-full overflow-hidden rounded-xl border border-line bg-white', compact ? 'h-36 md:h-40' : 'h-52 md:h-64')}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={product.image}
            className="absolute inset-0"
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02, y: -8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src={product.image} alt={`${product.item} ${product.category}`} fill priority={priority} sizes="(max-width: 768px) 100vw, 420px" className={classNames('object-contain', compact ? 'p-3' : 'p-5')} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      className={classNames('grid place-items-center rounded-xl border border-dashed border-line-strong bg-white p-5 text-center text-body', compact ? 'h-36 md:h-40' : 'h-52 md:h-64')}
    >
      <div>
        <p className="text-sm font-bold text-brand">Image needed</p>
        <p className="mt-2 text-sm leading-6">
          Add a product image for {product.item} to show this bag here.
        </p>
      </div>
    </motion.div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-3 text-sm last:border-b-0">
      <span className="text-body">{label}</span>
      <span className="min-w-0 max-w-[180px] break-words text-right font-semibold text-ink">{value}</span>
    </div>
  )
}

function MiniSummary({
  product,
  quantity,
  caseCount,
  estimatedTotal,
}: {
  product: QuoteProduct | null
  quantity: number | null
  caseCount: number
  estimatedTotal: number | null
}) {
  const rows = [
    { label: 'Bag', value: product ? `${product.item} ${product.size}` : 'Select a product' },
    { label: 'Qty', value: quantity ? quantity.toLocaleString() : 'Choose tier' },
    { label: 'Cases', value: caseCount ? String(caseCount) : '0' },
    { label: 'Total', value: estimatedTotal === null ? 'Select quantity' : money(estimatedTotal) },
  ]

  return (
    <motion.div
      className="hidden rounded-xl border border-line bg-white p-3 lg:grid lg:grid-cols-4 lg:gap-2 xl:hidden"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
    >
      {rows.map((row) => (
        <div key={row.label} className="min-w-0 rounded-lg border border-line bg-white px-3 py-2">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted-text">{row.label}</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={row.value}
              className={classNames('mt-1 truncate text-sm font-semibold', row.label === 'Total' ? 'text-brand' : 'text-ink')}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.16 }}
            >
              {row.value}
            </motion.p>
          </AnimatePresence>
        </div>
      ))}
    </motion.div>
  )
}

export default function MakeYourQuoteConfigurator() {
  const reduceMotion = useReducedMotion()
  // Open straight onto bag selection; the old step-0 intro just added a click before any choice.
  const [step, setStep] = useState<Step>(1)
  const [category, setCategory] = useState<QuoteCategory | ''>('')
  const [productItem, setProductItem] = useState('')
  const [quantity, setQuantity] = useState<number | null>(null)
  const [printColors, setPrintColors] = useState<1 | 2 | 3>(1)
  const [printSides, setPrintSides] = useState<PrintSides>('Front only')
  const [customer, setCustomer] = useState({ name: '', company: '', email: '', phone: '', zip: '' })
  const [honeypot, setHoneypot] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef<TurnstileHandle>(null)
  const [error, setError] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [stepDirection, setStepDirection] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const flowPanelRef = useRef<HTMLDivElement | null>(null)

  const product = useMemo(() => quoteProducts.find((item) => item.item === productItem) || null, [productItem])
  const configuredProduct = useMemo(
    () => (product ? getConfiguredProduct(product, printColors) : null),
    [printColors, product],
  )
  const productsForCategory = useMemo(
    () => quoteProducts.filter((item) => item.category === category),
    [category],
  )

  const caseCount = product && quantity ? Math.ceil(quantity / product.pack) : 0
  const subtotal = product && quantity ? getSubtotal(product, quantity) : 0
  const plateFees = product ? getPlateFees(product, printSides) : 0
  const freight = product && quantity ? getFreight(product, quantity, customer.zip, subtotal) : null
  const estimatedTotal = product && quantity ? subtotal + plateFees + (freight?.fsc ?? 0) : null
  const totalIncludesShipping = Boolean(freight && freight.fsc !== null)
  const isPaperCustomUnderMinimum = Boolean(product?.customPrintable && quantity && caseCount < 4)
  const progress = step === 0 ? 0 : Math.round((step / 6) * 100)
  const activeStepLabel = step > 0 ? stepLabels[step - 1] : 'Start'
  const activeStepDescription = step > 0 ? stepDescriptions[step - 1] : 'Start your quote.'

  const canContinue = useMemo(() => {
    if (step === 1) return Boolean(category)
    if (step === 2) return Boolean(product)
    if (step === 3) return Boolean(product && quantity && !isPaperCustomUnderMinimum)
    if (step === 4) return Boolean(product && (!product.customPrintable || (printColors && printSides)))
    if (step === 5) return Boolean(customer.name.trim() && customer.email.trim() && customer.zip.trim())
    return true
  }, [category, customer.email, customer.name, customer.zip, isPaperCustomUnderMinimum, printColors, printSides, product, quantity, step])

  // Deep link: /makeyourquote?item=25 preselects that bag and opens the quantity step.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('item')?.replace(/\D/g, '')
    const match = requested ? quoteProducts.find((item) => item.item.replace(/\D/g, '') === requested) : undefined
    if (match) {
      setCategory(match.category)
      setProductItem(match.item)
      setStep(3)
      trackQuoteEvent('quote_product_selected', { item: match.item, source: 'deep_link' })
    }
    trackQuoteEvent('quote_step_view', { step: match ? 3 : 1 })
  }, [])

  const goToStep = (nextStep: Step) => {
    if (isTransitioning || nextStep === step) return
    setError('')
    setStepDirection(nextStep >= step ? 1 : -1)
    if (reduceMotion) {
      setStep(nextStep)
      window.requestAnimationFrame(() => {
        flowPanelRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
      trackQuoteEvent('quote_step_view', { step: nextStep })
      return
    }
    setIsTransitioning(true)
    window.setTimeout(() => {
      setStep(nextStep)
      setIsTransitioning(false)
      window.requestAnimationFrame(() => {
        flowPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }, 120)
    trackQuoteEvent('quote_step_view', { step: nextStep })
  }

  const goBack = () => {
    if (step <= 1 || isTransitioning) return
    goToStep((step - 1) as Step)
  }

  const continueFromStep = () => {
    if (!canContinue) {
      setError(isPaperCustomUnderMinimum ? 'Custom printed bags require a minimum order of 4 cases.' : 'Please complete this step before continuing.')
      return
    }
    goToStep((step + 1) as Step)
  }

  const selectCategory = (nextCategory: QuoteCategory) => {
    setCategory(nextCategory)
    setProductItem('')
    setQuantity(null)
    trackQuoteEvent('quote_category_selected', { category: nextCategory })
  }

  const selectProduct = (nextProduct: QuoteProduct) => {
    setProductItem(nextProduct.item)
    setQuantity(null)
    setPrintColors(1)
    setPrintSides('Front only')
    trackQuoteEvent('quote_product_selected', { item: nextProduct.item })
  }

  const submit = async () => {
    if (submitting) return
    if (!product || !quantity) return
    if (!canContinue) {
      setError('Name, email, and ZIP code are required.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/makeyourquote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item: product.item,
          quantity,
          printColors: product.customPrintable ? printColors : 0,
          printSides: product.customPrintable ? printSides : 'Stock only',
          customer,
          sourcePath: window.location.pathname,
          website: honeypot,
          turnstileToken,
        }),
      })

      const json = await response.json().catch(() => null)
      if (!response.ok) throw new Error(json?.error || 'Quote submission failed.')

      trackQuoteEvent('quote_submitted', { item: product.item, quantity, estimatedTotal })
      setSubmitted(true)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong sending your quote.')
    } finally {
      turnstileRef.current?.reset()
      setSubmitting(false)
    }
  }

  const motionProps = reduceMotion
    ? {}
    : {
        variants: screenVariants,
        custom: stepDirection,
        initial: 'initial',
        animate: 'animate',
        exit: 'exit',
        transition: { duration: 0.26, ease: [0.16, 1, 0.3, 1] as const },
      }

  return (
    <motion.div
      className="quote-web relative min-h-screen text-ink"
      initial={reduceMotion ? undefined : { opacity: 0 }}
      animate={reduceMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    >
      <PageHero
        title="Get your bag price"
        lede="Six quick steps. Your price updates as you go, and nothing is ordered until you approve a proof."
        actions={
          <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-2.5 text-sm font-semibold min-[400px]:grid-cols-2 md:flex md:flex-wrap">
            {trustItems.map((item, index) => (
              <li key={item} className="inline-flex min-w-0 items-center gap-2">
                <span className="muted-text flex-none">
                  <TrustIcon index={index} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        }
      />

      <section className="section-container relative py-8 md:py-12">
        {step > 0 && !submitted && (
          <div className="mb-4">
            <MiniSummary product={product} quantity={quantity} caseCount={caseCount} estimatedTotal={estimatedTotal} />
          </div>
        )}
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div
            ref={flowPanelRef}
            className="relative min-w-0 scroll-mt-24 rounded-xl border border-line bg-white p-4 sm:p-6 md:min-h-[560px] md:p-8"
          >
            {!submitted && step > 0 && (
              <div className="mb-8 border-b border-line pb-5">
                {/* The step's own h2 names it, so this header only shows position and progress. */}
                <p className="text-sm text-body">
                  <span className="font-bold text-brand">Step {step} of 6</span>
                  <span className="sr-only">: {activeStepLabel}.</span> {activeStepDescription}
                </p>
                <div
                  className="mt-4 h-1.5 overflow-hidden rounded-full bg-line"
                  role="progressbar"
                  aria-label="Quote progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <motion.div
                    className="h-full bg-brand"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="mt-3 hidden grid-cols-6 gap-2 text-xs font-bold md:grid">
                  {stepLabels.map((label, index) => {
                    const state = index + 1 === step ? 'active' : index + 1 < step ? 'done' : 'upcoming'
                    return (
                      <span
                        key={label}
                        className={classNames(
                          'truncate',
                          state === 'active' && 'text-brand',
                          state === 'done' && 'text-ink',
                          state === 'upcoming' && 'text-muted-text',
                        )}
                      >
                        {label}
                      </span>
                    )
                  })}
                </div>
              </div>
            )}
            <AnimatePresence>
              {isTransitioning && (
                <motion.div
                  className="absolute inset-0 z-20 grid place-items-center rounded-xl bg-white/90"
                  role="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <div className="grid gap-3 text-center text-sm font-bold text-brand">
                    <span aria-hidden="true" className="mx-auto h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent motion-reduce:animate-none" />
                    <span>Preparing step</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="success" {...motionProps} className="relative grid min-h-[500px] place-items-center overflow-hidden text-center">
                  {!reduceMotion && (
                    <div className="pointer-events-none absolute inset-0">
                        {Array.from({ length: 10 }).map((_, index) => (
                        <motion.span
                          key={index}
                          className="absolute h-1.5 w-1.5 rounded-full bg-brand"
                          style={{ left: `${15 + ((index * 37) % 70)}%`, top: `${18 + ((index * 23) % 58)}%` }}
                          initial={{ opacity: 0, scale: 0.4, y: 0 }}
                          animate={{ opacity: [0, 0.85, 0], scale: [0.4, 1, 0.6], y: [-4, -38, -62] }}
                          transition={{ duration: 1.35, delay: index * 0.035, ease: 'easeOut' }}
                        />
                      ))}
                    </div>
                  )}
                  <div className="relative max-w-xl">
                    <motion.div
                      className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-brand bg-brand text-white"
                      initial={reduceMotion ? undefined : { scale: 0.72, opacity: 0 }}
                      animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="3">
                        <motion.path
                          d="M5 12.5 10 17l9-10"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={reduceMotion ? undefined : { pathLength: 0 }}
                          animate={reduceMotion ? undefined : { pathLength: 1 }}
                          transition={{ duration: 0.48, delay: 0.18, ease: 'easeOut' }}
                        />
                      </svg>
                    </motion.div>
                    <Heading level={2} size="section" className="mt-7">Quote request received.</Heading>
                    <p className="mt-4 text-lg leading-relaxed text-body">Thank you. We will contact you shortly with the next step.</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setStep(1)
                        setCategory('')
                        setProductItem('')
                        setQuantity(null)
                        setCustomer({ name: '', company: '', email: '', phone: '', zip: '' })
                      }}
                      className="btn-primary mt-8"
                    >
                      Restart Quote
                    </button>
                  </div>
                </motion.div>
              ) : step === 1 ? (
                <motion.div key="category" {...motionProps}>
                  <Heading level={2} size="band">Select bag category</Heading>
                  <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {quoteCategories.map((item, index) => {
                      const active = category === item
                      return (
                        <motion.button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          variants={itemVariants}
                          initial={reduceMotion ? undefined : 'initial'}
                          animate={reduceMotion ? undefined : 'animate'}
                          transition={{ delay: index * 0.04 }}
                          onClick={() => selectCategory(item)}
                          whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                          className={classNames(
                            'flex min-w-0 items-center gap-4 rounded-xl border p-3 pr-4 text-left transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none',
                            active ? 'border-brand bg-tint-brand text-ink ring-1 ring-brand' : 'border-line bg-white text-ink hover:border-brand hover:shadow-card-hover',
                          )}
                        >
                          {categoryImages[item] && (
                            <span className="relative block h-[124px] w-[78px] flex-none overflow-hidden rounded-lg border border-line bg-white">
                              <Image src={categoryImages[item]} alt="" fill sizes="78px" className="object-cover" />
                            </span>
                          )}
                          <span className="min-w-0">
                            <span className="block break-words font-display text-2xl font-extrabold leading-tight text-ink" style={{ fontStretch: '78%' }}>
                              {item}
                            </span>
                            <span className="mt-1.5 block text-sm leading-6 text-body">{categoryDescriptions[item]}</span>
                            <span className="mt-1.5 block text-sm font-semibold text-brand">{categorySizes[item]}</span>
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                </motion.div>
              ) : step === 2 ? (
                <motion.div key="product" {...motionProps}>
                  <Heading level={2} size="band">Select product</Heading>
                  <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                    {productsForCategory.map((item) => {
                      const active = productItem === item.item
                      return (
                        <motion.button
                          key={item.item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => selectProduct(item)}
                          whileHover={reduceMotion ? undefined : { y: -2 }}
                          whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                          className={classNames('min-w-0 rounded-xl border p-4 text-left transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none', active ? 'border-brand bg-tint-brand text-ink ring-1 ring-brand' : 'border-line bg-white text-ink hover:border-brand hover:shadow-card-hover')}
                        >
                          <ProductVisual product={getConfiguredProduct(item, printColors)} reduceMotion={reduceMotion} />
                          <div className="mt-4 flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="font-display text-3xl font-extrabold leading-none text-ink" style={{ fontStretch: '78%' }}>{item.item}</p>
                              <p className="mt-1.5 text-sm text-body">{item.size}</p>
                            </div>
                            <p className="flex-none text-right text-sm font-semibold text-brand">{item.pack.toLocaleString()} / case</p>
                          </div>
                          <p className="mt-3 text-sm text-muted-text">{item.material}</p>
                        </motion.button>
                      )
                    })}
                  </div>
                </motion.div>
              ) : step === 3 && product ? (
                <motion.div key="quantity" {...motionProps}>
                  <Heading level={2} size="band">Select quantity</Heading>
                  <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {quantityTiers(product).map((tier) => {
                      const active = quantity === tier
                      const cases = Math.ceil(tier / product.pack)
                      // Same rule as isPaperCustomUnderMinimum: offering it would only lead to an error on Continue.
                      const belowMinimum = product.customPrintable && cases < 4
                      return (
                        <motion.button
                          key={tier}
                          type="button"
                          disabled={belowMinimum}
                          aria-pressed={active}
                          aria-describedby={belowMinimum ? `min-note-${tier}` : undefined}
                          onClick={() => {
                            setQuantity(tier)
                            trackQuoteEvent('quote_quantity_selected', { quantity: tier })
                          }}
                           whileHover={reduceMotion || belowMinimum ? undefined : { y: -2 }}
                           whileTap={reduceMotion || belowMinimum ? undefined : { scale: 0.985 }}
                           className={classNames(
                             'relative min-w-0 rounded-xl border p-5 text-left transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none',
                             belowMinimum
                               ? 'cursor-not-allowed border-dashed border-line-strong bg-tint text-muted-text'
                               : active
                                 ? 'border-brand bg-tint-brand text-ink ring-1 ring-brand'
                                 : 'border-line bg-white text-ink hover:border-brand hover:shadow-card-hover',
                          )}
                        >
                          {belowMinimum && (
                            <span id={`min-note-${tier}`} className="absolute right-4 top-4 rounded-md border border-line bg-white px-2 py-1 text-xs font-semibold text-muted-text">
                              Below 4-case minimum
                            </span>
                          )}
                          {active && (
                            <motion.span
                              layoutId="selected-quantity"
                              className="absolute right-4 top-4 rounded-md bg-brand px-2 py-1 text-xs font-semibold text-white"
                              initial={reduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                            >
                              Selected
                            </motion.span>
                          )}
                          <p className="font-display text-4xl font-extrabold leading-none" style={{ fontStretch: '78%' }}>{tier.toLocaleString()}</p>
                          <p className={classNames('mt-2 text-sm', belowMinimum ? 'text-muted-text' : 'text-body')}>{cases} case{cases === 1 ? '' : 's'} estimated</p>
                          <AnimatePresence mode="wait">
                            <motion.p
                              key={`${tier}-${active}`}
                              className={classNames('mt-4 text-base font-bold', belowMinimum ? 'text-muted-text' : 'text-brand')}
                              initial={reduceMotion ? undefined : { opacity: 0, y: 5 }}
                              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                              exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
                              transition={{ duration: 0.16 }}
                            >
                              {money(getSubtotal(product, tier))}
                            </motion.p>
                          </AnimatePresence>
                        </motion.button>
                      )
                    })}
                  </div>
                  {isPaperCustomUnderMinimum && (
                    <p className="mt-5 rounded-xl border border-error bg-white p-4 text-sm font-bold text-error">
                      Custom printed bags require a minimum order of 4 cases.
                    </p>
                  )}
                </motion.div>
              ) : step === 4 && product ? (
                <motion.div key="print" {...motionProps}>
                  <Heading level={2} size="band">Printing options</Heading>
                  {!product.customPrintable ? (
                    <div className="mt-8 rounded-xl border border-line bg-white p-5 sm:p-6">
                      <p className="font-display text-3xl font-extrabold text-ink" style={{ fontStretch: '78%' }}>Stock only</p>
                      <p className="mt-3 max-w-2xl leading-relaxed text-body">Plastic bags do not use custom print options, plate fees, or print configuration.</p>
                    </div>
                  ) : (
                    <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                      <div>
                        <p className="text-sm font-bold text-ink">How many print colors?</p>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {[1, 2, 3].map((colorCount) => (
                            <button
                              key={colorCount}
                              type="button"
                              aria-pressed={printColors === colorCount}
                              aria-label={`${colorCount} color${colorCount === 1 ? '' : 's'}`}
                              onClick={() => setPrintColors(colorCount as 1 | 2 | 3)}
                              className={classNames('min-h-[92px] rounded-xl border font-display text-4xl font-extrabold transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none', printColors === colorCount ? 'border-brand bg-tint-brand text-ink ring-1 ring-brand' : 'border-line bg-white text-ink hover:border-brand hover:shadow-card-hover')}
                            >
                              {colorCount}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink">Print sides?</p>
                        <div className="mt-3 grid gap-2">
                          {(['Front only', 'Front + back'] as PrintSides[]).map((side) => (
                            <button
                              key={side}
                              type="button"
                              aria-pressed={printSides === side}
                              onClick={() => setPrintSides(side)}
                              className={classNames('min-h-[92px] rounded-xl border px-4 text-left text-xl font-bold transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none', printSides === side ? 'border-brand bg-tint-brand text-ink ring-1 ring-brand' : 'border-line bg-white text-ink hover:border-brand hover:shadow-card-hover')}
                            >
                              {side}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : step === 5 ? (
                <motion.div key="contact" {...motionProps}>
                  <Heading level={2} size="band">Customer information</Heading>
                  <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {[
                      ['name', 'Name', true],
                      ['company', 'Company Name', false],
                      ['email', 'Email', true],
                      ['phone', 'Phone', false],
                      ['zip', 'ZIP Code', true],
                    ].map(([key, label, required]) => (
                      <label key={String(key)} className="grid min-w-0 gap-2 text-sm font-bold text-ink">
                        {label}{required ? ' *' : ''}
                        <input
                          type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}
                          value={customer[key as keyof typeof customer]}
                          onChange={(event) => setCustomer((current) => ({ ...current, [key as string]: event.target.value }))}
                          className="min-h-[48px] w-full min-w-0 rounded-lg border border-line-strong bg-white px-3 text-base font-normal text-ink focus:border-brand"
                        />
                      </label>
                    ))}
                  </div>
                </motion.div>
              ) : step === 6 && product && quantity ? (
                <motion.div key="results" {...motionProps}>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <Heading level={2} size="band">Quote results</Heading>
                      <p className="mt-3 text-base leading-relaxed text-body">Review the estimate, then send it to our team.</p>
                    </div>
                    <p className="text-sm font-semibold text-muted-text">{product.item} / {quantity.toLocaleString()} bags</p>
                  </div>

                  <div className="mt-8 grid grid-cols-1 gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
                    {configuredProduct && (
                      <motion.div
                        className="min-w-0 rounded-xl border border-line bg-white p-4"
                        initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
                        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.26 }}
                      >
                        <ProductVisual product={configuredProduct} reduceMotion={reduceMotion} />
                        <p className="mt-3 text-sm font-semibold text-muted-text">
                          {product.customPrintable ? `${printColors}-color custom render` : 'Stock render'}
                        </p>
                      </motion.div>
                    )}
                    <motion.div
                    className="relative min-w-0 overflow-hidden rounded-xl border border-line bg-white p-5 sm:p-6 md:p-8"
                    initial={reduceMotion ? undefined : { opacity: 0, scale: 0.98, y: 12 }}
                    animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 bg-brand"
                      initial={reduceMotion ? undefined : { scaleX: 0, opacity: 0 }}
                      animate={reduceMotion ? undefined : { scaleX: 1, opacity: 0.8 }}
                      transition={{ duration: 0.7, delay: 0.12 }}
                    />
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted-text">{totalIncludesShipping ? 'Estimated total' : 'Estimated before shipping'}</p>
                    <motion.p
                      className="mt-3 break-words font-display text-5xl font-extrabold leading-none tracking-[-0.01em] text-brand md:text-6xl"
                      style={{ fontStretch: '78%' }}
                      initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
                      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      transition={{ delay: 0.08, duration: 0.32 }}
                    >
                      <CountUpMoney value={estimatedTotal} fallback="Select quantity" />
                    </motion.p>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-body">
                      {freight?.fsc === null ? `${freight.message}. Product subtotal and plate fees are shown above.` : 'Includes product subtotal, plate fees, and estimated fuel surcharge.'}
                    </p>
                    </motion.div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {[
                      ['Product subtotal', money(subtotal)],
                      ['Plate fees', money(product.customPrintable ? plateFees : 0)],
                      ['Estimated shipping', freight?.fsc === null ? freight.message : money(freight?.fsc || 0)],
                      ['Estimated case count', `${caseCount} case${caseCount === 1 ? '' : 's'}`],
                      ['Lead time estimate', getLeadTime(product)],
                    ].map(([label, value], index) => (
                      <motion.div
                        key={label}
                        initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
                        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        transition={{ delay: 0.16 + index * 0.035 }}
                        className="min-w-0 rounded-xl border border-line bg-white p-4"
                      >
                        <p className="text-sm text-body">{label}</p>
                        <p className="mt-1.5 break-words text-lg font-semibold text-ink">{value}</p>
                      </motion.div>
                    ))}
                  </div>
                  <p className="mt-6 rounded-xl border border-line bg-surface-cream p-4 text-sm leading-6 text-body">
                    {DISCLAIMER}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {error && <p role="alert" className="mt-6 rounded-xl border border-error bg-white p-3 text-sm font-bold text-error">{error}</p>}

            {!submitted && step > 0 && (
              <div className="mt-8 hidden flex-wrap items-center justify-between gap-3 border-t border-line pt-6 md:flex">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={isTransitioning}
                    className="btn-secondary disabled:pointer-events-none disabled:opacity-60"
                  >
                    Back
                  </button>
                ) : (
                  <span aria-hidden="true" />
                )}
                {step < 6 ? (
                  <button
                    type="button"
                    onClick={continueFromStep}
                    disabled={!canContinue || isTransitioning}
                    className="btn-primary disabled:pointer-events-none disabled:opacity-60"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    disabled={submitting || isTransitioning}
                    className="btn-primary min-w-[210px] disabled:pointer-events-none disabled:opacity-70"
                  >
                    {submitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent motion-reduce:animate-none" />
                        Submitting
                      </span>
                    ) : (
                      'Submit Quote Request'
                    )}
                  </button>
                )}
              </div>
            )}
          </div>

          <aside className="min-w-0 xl:sticky xl:top-24 xl:self-start">
            <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-2xl text-ink">Your quote</h3>
                <span className="text-xs font-semibold text-muted-text">Updates as you go</span>
              </div>
              <AnimatePresence mode="wait">
                {configuredProduct && (
                  <motion.div
                    key={`${configuredProduct.item}-${configuredProduct.image}`}
                    className="mt-4"
                    initial={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                    animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProductVisual product={configuredProduct} reduceMotion={reduceMotion} />
                  </motion.div>
                )}
              </AnimatePresence>
              {!product && (
                <div className="mt-4 rounded-lg border border-dashed border-line-strong bg-surface-cream p-4 text-sm leading-6 text-body">
                  Your bag and price will show here as you choose.
                </div>
              )}
              <div className="mt-4">
                <SummaryRow label="Category" value={category || 'Not selected'} />
                <SummaryRow label="Product" value={product ? `${product.item} ${product.size}` : 'Not selected'} />
                <SummaryRow label="Quantity" value={quantity ? quantity.toLocaleString() : 'Not selected'} />
                <SummaryRow label="Cases" value={caseCount ? String(caseCount) : '0'} />
                <SummaryRow label="Print" value={product?.customPrintable ? `${printColors} color, ${printSides}` : product ? 'Stock only' : 'Not selected'} />
                <SummaryRow label="Subtotal" value={subtotal ? money(subtotal) : '$0.00'} />
                <SummaryRow label="Estimated shipping" value={freight ? (freight.fsc === null ? freight.message : money(freight.fsc)) : 'ZIP needed'} />
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-ink pt-4">
                <span className="text-sm font-bold text-ink">{totalIncludesShipping ? 'Estimated total' : 'Estimate before shipping'}</span>
                <span className="font-display text-3xl font-extrabold text-brand" style={{ fontStretch: '78%' }}>
                  {estimatedTotal === null ? '$0.00' : money(estimatedTotal)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="pb-24 md:pb-6" />

      {!submitted && step > 0 && (
        <div className="print-hide fixed inset-x-0 bottom-0 z-[70] border-t border-line bg-white p-3 shadow-menu md:hidden">
          <div className={classNames('mx-auto grid max-w-xl gap-2', step > 1 ? 'grid-cols-[0.65fr_1fr]' : 'grid-cols-1')}>
            {step > 1 && (
              <button
                type="button"
                onClick={goBack}
                disabled={isTransitioning}
                className="btn-secondary min-h-[52px] disabled:pointer-events-none disabled:opacity-60"
              >
                Back
              </button>
            )}
            {step < 6 ? (
              <button
                type="button"
                onClick={continueFromStep}
                disabled={!canContinue || isTransitioning}
                className="btn-primary min-h-[52px] disabled:pointer-events-none disabled:opacity-60"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={submitting || isTransitioning}
                className="btn-primary min-h-[52px] disabled:pointer-events-none disabled:opacity-70"
              >
                {submitting ? 'Submitting' : 'Submit Quote'}
              </button>
            )}
          </div>
        </div>
      )}
      <div className="fixed bottom-4 right-4 z-50">
        <HoneypotField value={honeypot} onChange={setHoneypot} />
        <TurnstileWidget ref={turnstileRef} action="makeyourquote" onToken={setTurnstileToken} />
      </div>
    </motion.div>
  )
}
