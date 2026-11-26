import Link from 'next/link'
import type { AnchorHTMLAttributes } from 'react'

export type SmartLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string }

/** True for site paths ("/makeyourquote"); false for sms:, tel:, mailto:, #hash and external URLs. */
export function isInternalHref(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//')
}

/** next/link for internal paths, a plain <a> for sms:/tel:/mailto:/external/#hash. */
export default function SmartLink({ href, ...rest }: SmartLinkProps) {
  if (isInternalHref(href)) return <Link href={href} {...rest} />
  return <a href={href} {...rest} />
}
