'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'

import { Link, usePathname } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { LanguageSwitcher } from './language-switcher'
import { Logo } from './logo'
import { cn } from '@/lib/utils'
import type { Page } from '@/lib/types'

const links = [
  { key: 'home', href: '/' },
  { key: 'products', href: '/products' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
]

export function SiteHeader({ pages = [] }: { pages?: Page[] }) {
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

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active ? 'text-teal' : 'text-slate-600 hover:text-navy',
                )}
              >
                {t(link.key)}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-teal" />
                )}
              </Link>
            )
          })}
          {pages.map((page) => {
            const active = pathname === `/${page.slug}`
            return (
              <Link
                key={page.id}
                href={`/${page.slug}`}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  active ? 'text-teal' : 'text-slate-600 hover:text-navy',
                )}
              >
                {locale === 'zh' ? page.titleZh || page.titleEn : page.titleEn}
                {active && (
                  <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-teal" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">
              {t('getQuote')}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t('openMenu')}>
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] p-0">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b px-6 py-5">
                  <SheetTitle className="text-lg font-bold text-navy">NOVATRADE</SheetTitle>
                </div>
                <nav className="flex flex-col gap-1 p-4">
                  {links.map((link) => {
                    const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
                    return (
                      <Link
                        key={link.key}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                          active ? 'bg-teal/10 text-teal' : 'text-slate-700 hover:bg-slate-50',
                        )}
                      >
                        {t(link.key)}
                      </Link>
                    )
                  })}
                  {pages.map((page) => {
                    const active = pathname === `/${page.slug}`
                    return (
                      <Link
                        key={page.id}
                        href={`/${page.slug}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'rounded-xl px-4 py-3 text-base font-semibold transition-colors',
                          active ? 'bg-teal/10 text-teal' : 'text-slate-700 hover:bg-slate-50',
                        )}
                      >
                        {locale === 'zh' ? page.titleZh || page.titleEn : page.titleEn}
                      </Link>
                    )
                  })}
                </nav>
                <div className="mt-auto p-6">
                  <Button asChild className="w-full">
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      {t('getQuote')}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
