import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import SmartLink from './SmartLink'
import { cx } from './cx'

export type ButtonVariant = 'primary' | 'secondary' | 'inverse' | 'heroPrimary' | 'heroSecondary'
export type ButtonSize = 'md' | 'lg'

type ButtonOwnProps = {
  /**
   * primary   .btn-primary: solid green; flips to white automatically on bg-brand / bg-brand-600 / .page-hero.
   * secondary .btn-secondary: white with green outline (transparent + white outline inside .page-hero).
   * inverse   .btn-secondary-inverse: white outline for green/dark bands outside .page-hero.
   * heroPrimary / heroSecondary: the homepage hero's own pair on the green band (white button with shadow,
   *           white outline). Always 54px tall; `size` is ignored. Prefer primary/secondary size="lg" in PageHero.
   */
  variant?: ButtonVariant
  /** md = 48px (default). lg = 54px, px-7, 17px text (hero actions). */
  size?: ButtonSize
  /** Append a decorative "→". */
  arrow?: boolean
  fullWidth?: boolean
  className?: string
  children: ReactNode
}

export type ButtonLinkProps = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'> & { href: string }
export type ButtonButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }
export type ButtonProps = ButtonLinkProps | ButtonButtonProps

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  inverse: 'btn-secondary-inverse',
  heroPrimary:
    'inline-flex min-h-[54px] items-center gap-2 rounded-lg bg-white px-7 text-[17px] font-bold text-brand shadow-hero-button hover:bg-tint-on-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
  heroSecondary:
    'inline-flex min-h-[54px] items-center rounded-lg border-2 border-white/60 px-7 text-[17px] font-bold text-white hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
}

const LARGE = 'min-h-[54px] px-7 text-[17px]'

function buttonClass(variant: ButtonVariant, size: ButtonSize, fullWidth: boolean | undefined, className?: string) {
  const isHero = variant === 'heroPrimary' || variant === 'heroSecondary'
  return cx(VARIANT[variant], !isHero && size === 'lg' && LARGE, fullWidth && 'w-full', className)
}

/**
 * The site button. Maps to the .btn-* classes in globals.css, so the CSS stays the source of truth.
 * With `href`: next/link for /paths, a plain <a> for sms:, tel:, mailto: and external URLs. Without: <button>.
 */
export default function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', arrow, fullWidth, className, children } = props
  const classes = buttonClass(variant, size, fullWidth, className)
  const content = (
    <>
      {children}
      {arrow ? <span aria-hidden="true">→</span> : null}
    </>
  )

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { variant: _v, size: _s, arrow: _a, fullWidth: _f, className: _c, children: _ch, href, ...rest } = props
    return (
      <SmartLink href={href} className={classes} {...rest}>
        {content}
      </SmartLink>
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, arrow: _a, fullWidth: _f, className: _c, children: _ch, href: _h, type, ...rest } = props
  return (
    <button type={type ?? 'button'} className={classes} {...rest}>
      {content}
    </button>
  )
}
