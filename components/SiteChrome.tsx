'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AccessibilityControls from '@/components/AccessibilityControls'
import CouponDropDown from '@/components/CouponDropDown'
import MobileCtaBar from '@/components/MobileCtaBar'

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith('/admin')

  if (isAdmin) {
    return <main className="min-h-screen bg-[#FAF6F0]">{children}</main>
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <p className="print-hide bg-[#1A1A1A] px-4 py-2 text-center text-[13px] font-semibold leading-snug text-white">
        Family-made in Monroe, NC since 1955
        <span className="hidden sm:inline"> · No freight charge on 8+ cases · You approve a proof before we print</span>
      </p>
      <Navbar />
      <CouponDropDown />
      <main id="main-content" className="min-h-screen site-surface" tabIndex={-1}>
        {children}
      </main>
      <AccessibilityControls />
      <MobileCtaBar />
      <Footer />
    </>
  )
}
