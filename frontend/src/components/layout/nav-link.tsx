import type { AnchorHTMLAttributes } from 'react'

import { Link } from '@/i18n/navigation'
import { isInternalPath } from '@/lib/site-navigation'

interface NavLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
  locale: string
  newTab?: boolean | null
}

/**
 * Renders a CMS-managed link:
 * - clean internal paths (e.g. `/products`) go through next-intl's locale-aware Link;
 * - internal paths with a hash fall back to a plain anchor with the locale prefix;
 * - external URLs, mailto:/tel: and #anchors render as regular anchors.
 */
export function NavLink({ href, locale, newTab, children, ...rest }: NavLinkProps) {
  const clean = href.trim()
  const targetProps = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  if (isInternalPath(clean) && !clean.includes('#')) {
    return (
      <Link href={clean} {...targetProps} {...rest}>
        {children}
      </Link>
    )
  }

  const resolved = isInternalPath(clean) && clean.includes('#') ? `/${locale}${clean}` : clean
  return (
    <a href={resolved} {...targetProps} {...rest}>
      {children}
    </a>
  )
}
