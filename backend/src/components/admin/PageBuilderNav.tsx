'use client'

import { Link } from '@payloadcms/ui'
import { usePathname } from 'next/navigation'
import React from 'react'

const LINKS = [
  { href: '/admin/create-page', label: 'Create page', icon: '+' },
  { href: '/admin/layout-library', label: 'Layout library', icon: '▦' },
  { href: '/admin/guide', label: 'Build guide', icon: '?' },
  { href: '/admin/menu-guide', label: 'Menu guide', icon: '≡' },
]

export function PageBuilderNav() {
  const pathname = usePathname() || ''

  return (
    <div className="pb-nav">
      <div className="pb-nav__label">Page Builder</div>
      {LINKS.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
        return (
          <Link
            className={`pb-nav__link${active ? ' is-active' : ''}`}
            href={link.href}
            key={link.href}
            prefetch={false}
          >
            <span aria-hidden="true" className="pb-nav__icon">
              {link.icon}
            </span>
            <span className="pb-nav__label-text">{link.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
