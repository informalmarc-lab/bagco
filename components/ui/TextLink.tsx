import type { ReactNode } from 'react'
import SmartLink from './SmartLink'
import { cx } from './cx'

type TextLinkProps = {
  href: string
  /** light = green on light backgrounds (default); dark = white on green/dark bands. */
  tone?: 'light' | 'dark'
  className?: string
  children: ReactNode
}

const TONE = {
  light: 'font-semibold text-brand underline decoration-1 underline-offset-4 hover:text-ink',
  dark: 'font-semibold text-white underline decoration-1 underline-offset-4 hover:text-white/80',
} as const

/** The homepage underline link ("See every size"). Link for /paths, <a> for sms:/tel:/external. */
export default function TextLink({ href, tone = 'light', className, children }: TextLinkProps) {
  return (
    <SmartLink href={href} className={cx(TONE[tone], className)}>
      {children}
    </SmartLink>
  )
}
