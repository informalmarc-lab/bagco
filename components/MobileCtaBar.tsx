'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { contactTextHref } from '@/components/siteConfig'

// Pages with their own bottom action bar.
const HIDDEN_PREFIXES = ['/makeyourquote', '/generic-bag-quote', '/partners/dropship']

/** Phone-only bar that keeps "Get a price" one tap away once the visitor scrolls past the hero. */
export default function MobileCtaBar() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const hidden = HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix))

  useEffect(() => {
    if (hidden) return
    const update = () => setVisible(window.scrollY > 480)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [hidden, pathname])

  if (hidden) return null

  return (
    <nav
      aria-label="Quick actions"
      className={`mobile-sticky-cta print-hide transition-[transform,opacity] duration-200 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[130%] opacity-0'
      }`}
    >
      <Link href="/makeyourquote" className="mobile-sticky-cta-link mobile-sticky-cta-primary">
        Get a price
      </Link>
      <a href={contactTextHref} className="mobile-sticky-cta-link mobile-sticky-cta-secondary">
        Text us
      </a>
    </nav>
  )
}
