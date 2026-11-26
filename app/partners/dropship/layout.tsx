'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function DropShipPartnerLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.body.classList.add('dropship-partner-page')
    return () => document.body.classList.remove('dropship-partner-page')
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="section-container">
          <div className="flex min-h-[68px] items-center xl:min-h-[76px]">
            <Link
              href="/"
              className="inline-flex min-w-0 items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:gap-2.5"
              aria-label="Bag Supply Co"
            >
              <svg
                viewBox="0 0 22 26"
                className="h-7 w-6 flex-shrink-0 text-brand sm:h-8 sm:w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 9V7a4 4 0 018 0v2" />
                <rect x="2" y="9" width="18" height="15" rx="2" />
              </svg>
              <span className="font-display text-[21px] font-extrabold leading-none tracking-[-0.01em] text-ink" style={{ fontStretch: '82%' }}>
                Bag Supply Co
              </span>
            </Link>
          </div>
        </div>
      </header>
      {children}
      <style jsx global>{`
        body.dropship-partner-page > header.print-hide {
          display: none;
        }

        body.dropship-partner-page footer .section-container > .rounded-3xl {
          display: none;
        }

        body.dropship-partner-page .lead-dock,
        body.dropship-partner-page .mobile-sticky-cta {
          display: none;
        }
      `}</style>
    </>
  )
}
