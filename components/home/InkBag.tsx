'use client'

import { useState } from 'react'

// Approximate on-screen versions of stock uncoated inks. Real ink on white kraft paper reads slightly softer.
export const STOCK_INKS = [
  { name: 'Kelly Green 347U', hex: '#1E9A52' },
  { name: 'Black', hex: '#1A1A1A' },
  { name: 'Reflex Blue U', hex: '#2E3A93' },
  { name: 'Red 185U', hex: '#DD3B47' },
  { name: 'Purple 527U', hex: '#8550AE' },
  { name: 'Orange 158U', hex: '#EC7A34' },
  { name: 'Hunter Green 567U', hex: '#2F5D50' },
  { name: 'Process Blue U', hex: '#1689C9' },
] as const

type InkBagProps = { name: string; lines: [string, string]; mark: 'leaf' | 'cross' | 'paw' }

export default function InkBag({ name, lines, mark }: InkBagProps) {
  const [ink, setInk] = useState<(typeof STOCK_INKS)[number]>(STOCK_INKS[0])

  return (
    <div className="mx-auto w-full max-w-[460px] rounded-2xl border border-white/10 bg-[#173C22] px-6 pb-6 pt-9 sm:px-8 sm:pb-8 sm:pt-11">
      <svg
        viewBox="0 0 300 432"
        className="mx-auto block h-auto w-[230px] sm:w-[300px]"
        role="img"
        aria-label={`White paper bag printed with a sample logo in ${ink.name}`}
      >
        <defs>
          <linearGradient id="inkbag-paper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#F3F3EF" />
          </linearGradient>
          <radialGradient id="inkbag-floor" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#000000" stopOpacity="0.38" />
            <stop offset="1" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* soft shadow where the bag meets the counter */}
        <ellipse cx="150" cy="408" rx="150" ry="20" fill="url(#inkbag-floor)" />
        {/* bag body with serrated top */}
        <path
          d="M30 22 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 l7.5 -8 l7.5 8 V404 H30 Z"
          fill="url(#inkbag-paper)"
        />
        {/* gusset shading */}
        <path d="M30 22 L52 40 V384 L30 404 Z" fill="#E6E7E2" />
        <path d="M270 22 L248 40 V384 L270 404 Z" fill="#E6E7E2" />
        <line x1="52" y1="384" x2="248" y2="384" stroke="#D5D6D0" strokeWidth="1.5" />
        <line x1="30" y1="60" x2="270" y2="60" stroke="#ECECE8" strokeWidth="1" />

        {/* sample logo: printed in the chosen ink */}
        <g style={{ transition: 'fill 220ms ease, stroke 220ms ease' }} fill={ink.hex} stroke={ink.hex}>
          <circle cx="150" cy="178" r="62" fill="none" strokeWidth="7" style={{ transition: 'stroke 220ms ease' }} />
          {mark === 'leaf' && (
            <path d="M150 136 C176 152 182 186 150 220 C118 186 124 152 150 136 Z" stroke="none" style={{ transition: 'fill 220ms ease' }} />
          )}
          {mark === 'cross' && (
            <path d="M138 142 H162 V166 H186 V190 H162 V214 H138 V190 H114 V166 H138 Z" stroke="none" style={{ transition: 'fill 220ms ease' }} />
          )}
          {mark === 'paw' && (
            <g stroke="none" style={{ transition: 'fill 220ms ease' }}>
              <ellipse cx="150" cy="196" rx="22" ry="18" />
              <ellipse cx="124" cy="170" rx="8" ry="11" />
              <ellipse cx="140" cy="156" rx="8" ry="11" />
              <ellipse cx="160" cy="156" rx="8" ry="11" />
              <ellipse cx="176" cy="170" rx="8" ry="11" />
            </g>
          )}
          <text
            x="150"
            y="278"
            textAnchor="middle"
            stroke="none"
            fontSize="25"
            fontWeight="800"
            style={{ fontFamily: 'var(--font-display), sans-serif', fontStretch: '78%', transition: 'fill 220ms ease' }}
          >
            {name}
          </text>
        </g>
        <g fill="#1A1A1A" fontSize="11" textAnchor="middle" style={{ fontFamily: 'var(--font-sans), sans-serif' }}>
          <text x="150" y="306">{lines[0]}</text>
          <text x="150" y="324">{lines[1]}</text>
        </g>
      </svg>

      <fieldset className="mt-6 border-t border-white/10 pt-5">
        <legend className="sr-only">Try a stock ink color</legend>
        <p className="flex items-baseline justify-between gap-3 text-sm text-white/75">
          <span>Try a stock ink</span>
          <span className="font-semibold text-white" aria-live="polite">{ink.name}</span>
        </p>
        <div className="mt-3 flex justify-between gap-1">
          {STOCK_INKS.map((option) => {
            const selected = option.name === ink.name
            return (
              <button
                key={option.name}
                type="button"
                onClick={() => setInk(option)}
                aria-pressed={selected}
                aria-label={option.name}
                title={option.name}
                className="group inline-flex h-11 w-9 items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white sm:w-11"
              >
                <span
                  className={`block h-7 w-7 rounded-full border-2 transition-transform motion-reduce:transition-none sm:h-8 sm:w-8 ${
                    selected ? 'scale-110 border-white' : 'border-white/30 group-hover:border-white/80'
                  }`}
                  style={{ backgroundColor: option.hex }}
                />
              </button>
            )
          })}
        </div>
        <p className="mt-3 text-sm text-white/70">
          Up to 3 colors on the front. 24 stock inks, or we match your brand color for a one-time ink charge.
        </p>
      </fieldset>
    </div>
  )
}
