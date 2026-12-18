'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown, ChevronRight, Menu } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import {
  isActivePath,
  isInternalPath,
  pickPair,
  resolveNavLinks,
  type ResolvedNavLink,
} from '@/lib/site-navigation'
import { cn } from '@/lib/utils'
import type { MenuLink, NavigationSettings, Page } from '@/lib/types'
import { LanguageSwitcher } from './language-switcher'
import { Logo } from './logo'
import { NavLink } from './nav-link'

const LEGACY_LINKS = [
  { key: 'home', href: '/' },
  { key: 'products', href: '/products' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
] as const

function itemIsActive(pathname: string, item: ResolvedNavLink): boolean {
  return isActivePath(pathname, item.url) || item.children.some((child) => isActivePath(pathname, child.url))
}

export function SiteHeader({
  navigation = null,
  pages = [],
}: {
  navigation?: NavigationSettings | null
  pages?: Page[]
}) {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // A saved Header Menu global (even with zero items) takes over from the built-in fallback.
  const customMenuItems = navigation?.menuItems
  const hasCustomMenu =
    Array.isArray(customMenuItems) && (customMenuItems.length > 0 || navigation?.id != null)

  const legacyPages: MenuLink[] = pages.map((page) => ({
    id: String(page.id),
    labelEn: page.titleEn,
    labelZh: page.titleZh,
    url: `/${page.slug}`,
  }))
  const legacyItems: MenuLink[] = [
    ...LEGACY_LINKS.map((link) => ({
      labelEn: t(link.key),
      labelZh: t(link.key),
      url: link.href,
    })),
    ...legacyPages,
  ]
  const menu = resolveNavLinks(hasCustomMenu ? customMenuItems : legacyItems, locale)

  const cta = navigation?.cta
  const showCta = hasCustomMenu ? cta?.showCta !== false : true
  const ctaLabel = pickPair(cta?.labelEn, cta?.labelZh, locale) || t('getQuote')
  const ctaUrl = (cta?.url || '').trim() || '/contact'
  const ctaTargetProps = cta?.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  const ctaContent = (
    <>
      {ctaLabel}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </>
  )
  const renderCta = (onClick?: () => void) => {
    const clickProps = onClick ? { onClick } : {}
    if (isInternalPath(ctaUrl) && !ctaUrl.includes('#')) {
      return (
        <Link href={ctaUrl} {...ctaTargetProps} {...clickProps}>
          {ctaContent}
        </Link>
      )
    }
    const href = isInternalPath(ctaUrl) && ctaUrl.includes('#') ? `/${locale}${ctaUrl}` : ctaUrl
    return (
      <a href={href} {...ctaTargetProps} {...clickProps}>
        {ctaContent}
      </a>
    )
  }

  const desktopLinkClass = (active: boolean) =>
    cn(
      'relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      active ? 'text-teal' : 'text-slate-600 hover:text-navy',
    )
  const mobileLinkClass = (active: boolean) =>
    cn(
      'block rounded-xl px-4 py-3 text-base font-semibold transition-colors',
      active ? 'bg-teal/10 text-teal' : 'text-slate-700 hover:bg-slate-50',
    )
  const showMobileTrigger = menu.length > 0 || showCta

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-300',
        scrolled
          ? 'border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl'
          : 'border-transparent bg-white/70 backdrop-blur-md',
      )}
    >
      <div className="container-shell flex h-[72px] items-center justify-between gap-4">
        <Logo locale={locale} />

        {menu.length > 0 && (
          <nav className="hidden items-center xl:flex" aria-label="Main navigation">
            {menu.map((item, index) => {
              const active = itemIsActive(pathname, item)
              const selfActive = isActivePath(pathname, item.url)
              const key = item.id || `${item.url}-${item.label}-${index}`
              const underline = active ? (
                <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-teal" />
              ) : null

              if (item.children.length === 0) {
                return (
                  <NavLink
                    key={key}
                    href={item.url}
                    locale={locale}
                    newTab={item.newTab}
                    aria-current={selfActive ? 'page' : undefined}
                    className={desktopLinkClass(active)}
                  >
                    {item.label}
                    {underline}
                  </NavLink>
                )
              }

              const topContent = (
                <>
                  <span className="inline-flex items-center gap-1">
                    {item.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                  {underline}
                </>
              )

              return (
                <div key={key} className="group relative">
                  {item.url ? (
                    <NavLink
                      href={item.url}
                      locale={locale}
                      newTab={item.newTab}
                      aria-current={selfActive ? 'page' : undefined}
                      className={desktopLinkClass(active)}
                    >
                      {topContent}
                    </NavLink>
                  ) : (
                    <span tabIndex={0} className={cn(desktopLinkClass(active), 'cursor-default outline-none')}>
                      {topContent}
                    </span>
                  )}

                  <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-1 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-navy/10">
                      {item.children.map((child, childIndex) => {
                        const childActive = isActivePath(pathname, child.url)
                        return (
                          <NavLink
                            key={child.id || `${child.url}-${childIndex}`}
                            href={child.url}
                            locale={locale}
                            newTab={child.newTab}
                            aria-current={childActive ? 'page' : undefined}
                            className={cn(
                              'flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                              childActive
                                ? 'bg-teal/10 text-teal'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-navy',
                            )}
                          >
                            {child.label}
                            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
                          </NavLink>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          {showCta && (
            <Button asChild size="sm" className="hidden sm:inline-flex">
              {renderCta()}
            </Button>
          )}

          {showMobileTrigger && (
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="xl:hidden" aria-label={t('openMenu')}>
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b px-6 py-5">
                    <SheetTitle className="text-lg font-bold text-navy">NOVATRADE</SheetTitle>
                  </div>
                  <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4" aria-label="Mobile navigation">
                    {menu.map((item, index) => {
                      const active = itemIsActive(pathname, item)
                      const selfActive = isActivePath(pathname, item.url)
                      const key = item.id || `${item.url}-${item.label}-${index}`
                      return (
                        <div key={key}>
                          {item.url ? (
                            <NavLink
                              href={item.url}
                              locale={locale}
                              newTab={item.newTab}
                              aria-current={selfActive ? 'page' : undefined}
                              onClick={() => setOpen(false)}
                              className={mobileLinkClass(active)}
                            >
                              {item.label}
                            </NavLink>
                          ) : (
                            <div className={cn('px-4 py-3 text-base font-semibold', active ? 'text-teal' : 'text-slate-700')}>
                              {item.label}
                            </div>
                          )}
                          {item.children.length > 0 && (
                            <div className="ml-4 mt-0.5 flex flex-col gap-0.5 border-l border-slate-200 pl-3">
                              {item.children.map((child, childIndex) => {
                                const childActive = isActivePath(pathname, child.url)
                                return (
                                  <NavLink
                                    key={child.id || `${child.url}-${childIndex}`}
                                    href={child.url}
                                    locale={locale}
                                    newTab={child.newTab}
                                    aria-current={childActive ? 'page' : undefined}
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                      childActive
                                        ? 'bg-teal/10 text-teal'
                                        : 'text-slate-600 hover:bg-slate-50',
                                    )}
                                  >
                                    {child.label}
                                  </NavLink>
                                )
                              })}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </nav>
                  {showCta && (
                    <div className="mt-auto border-t p-6">
                      <Button asChild className="w-full">
                        {renderCta(() => setOpen(false))}
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  )
}
