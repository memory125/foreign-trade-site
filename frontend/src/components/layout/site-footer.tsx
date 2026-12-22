import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'

import { pickPair, renderTemplate, resolveNavLinks, type ResolvedNavLink } from '@/lib/site-navigation'
import { pick, type Category, type FooterSettings, type Page, type SiteSettings } from '@/lib/types'
import { cn } from '@/lib/utils'
import { NavLink } from './nav-link'
import { NewsletterForm } from './newsletter-form'
import { Logo } from './logo'

interface FooterProps {
  settings: SiteSettings | null
  categories: Category[]
  pages?: Page[]
  footer?: FooterSettings | null
}

interface FooterColumnView {
  key: string
  title: string
  links: ResolvedNavLink[]
}

// Up to 3 blocks sit side by side on desktop; 4 blocks use a roomier 2×2 grid
// (keeps long emails/headings readable); 5+ fall back to 3 columns.
const RIGHT_GRID_CLASS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2',
}
const DENSE_RIGHT_GRID_CLASS = 'grid-cols-2 sm:grid-cols-3'

export async function SiteFooter({ settings, categories, pages = [], footer = null }: FooterProps) {
  const t = await getTranslations('footer')
  const tn = await getTranslations('nav')
  const locale = await getLocale()
  const year = new Date().getFullYear()
  const company = pick(settings?.companyName, locale) || 'NovaTrade'

  // A saved Footer global (even with zero custom columns) takes over from the legacy layout.
  const footerColumns = footer?.columns
  const hasCustomFooter =
    Array.isArray(footerColumns) && (footerColumns.length > 0 || footer?.id != null)

  const fallbackQuickLinks = resolveNavLinks(
    [
      { labelEn: tn('home'), labelZh: tn('home'), url: '/' },
      { labelEn: tn('products'), labelZh: tn('products'), url: '/products' },
      { labelEn: tn('about'), labelZh: tn('about'), url: '/about' },
      { labelEn: tn('contact'), labelZh: tn('contact'), url: '/contact' },
      ...pages.map((page) => ({
        id: String(page.id),
        labelEn: page.titleEn,
        labelZh: page.titleZh,
        url: `/${page.slug}`,
      })),
    ],
    locale,
  )

  const columns: FooterColumnView[] = hasCustomFooter
    ? (footerColumns || [])
        .map((column, index) => ({
          key: column.id || `column-${index}`,
          title: pickPair(column.titleEn, column.titleZh, locale),
          links: resolveNavLinks(column.links, locale),
        }))
        .filter((column) => column.title || column.links.length > 0)
    : [{ key: 'quick-links', title: t('quickLinks'), links: fallbackQuickLinks }]

  const tagline =
    (hasCustomFooter && pickPair(footer?.taglineEn, footer?.taglineZh, locale)) ||
    pick(settings?.tagline, locale) ||
    t('tagline')

  const socialLinks = (hasCustomFooter ? footer?.showSocialLinks !== false : true)
    ? settings?.socialLinks || []
    : []

  const categoriesTitle =
    (hasCustomFooter && pickPair(footer?.categoriesTitleEn, footer?.categoriesTitleZh, locale)) ||
    t('categories')
  const showCategoriesBlock =
    (hasCustomFooter ? footer?.showCategories !== false : true) && categories.length > 0

  const contactTitle =
    (hasCustomFooter && pickPair(footer?.contactTitleEn, footer?.contactTitleZh, locale)) ||
    t('contact')
  const contactAddress = pick(settings?.address, locale)
  const showContactBlock =
    (hasCustomFooter ? footer?.showContact !== false : true) &&
    Boolean(settings?.email || settings?.phone || contactAddress)

  const showNewsletter = hasCustomFooter ? footer?.showNewsletter !== false : true
  const newsletterTitle =
    (hasCustomFooter && pickPair(footer?.newsletterTitleEn, footer?.newsletterTitleZh, locale)) ||
    t('newsletter')
  const newsletterDesc =
    (hasCustomFooter &&
      pickPair(footer?.newsletterDescriptionEn, footer?.newsletterDescriptionZh, locale)) ||
    t('newsletterDesc')

  const copyrightTemplate = hasCustomFooter
    ? pickPair(footer?.copyrightEn, footer?.copyrightZh, locale)
    : ''
  const copyright = copyrightTemplate
    ? renderTemplate(copyrightTemplate, { year: String(year), company })
    : `© ${year} ${/[.!?]$/.test(company) ? company : `${company}.`} ${t('copyright')}`

  const legalLinks = hasCustomFooter ? resolveNavLinks(footer?.legalLinks, locale) : []

  const rightBlocksCount =
    columns.length + (showCategoriesBlock ? 1 : 0) + (showContactBlock ? 1 : 0)
  const rightGridClass =
    rightBlocksCount > 4
      ? DENSE_RIGHT_GRID_CLASS
      : RIGHT_GRID_CLASS[Math.max(rightBlocksCount, 1)] || RIGHT_GRID_CLASS[3]

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-shell relative py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="[&_span]:!text-white [&_a]:!text-white">
              <Logo locale={locale} />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">{tagline}</p>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-teal/50 hover:text-teal"
                  >
                    {social.platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          {rightBlocksCount > 0 && (
            <div className="lg:col-span-8">
              <div className={cn('grid gap-x-8 gap-y-10', rightGridClass)}>
                {columns.map((column) => (
                  <div key={column.key}>
                    {column.title && (
                      <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                        {column.title}
                      </h3>
                    )}
                    {column.links.length > 0 && (
                      <ul className="space-y-3 text-sm">
                        {column.links.map((link, index) => (
                          <li key={link.id || `${link.url}-${index}`}>
                            <NavLink
                              href={link.url}
                              locale={locale}
                              newTab={link.newTab}
                              className="break-words transition-colors hover:text-teal"
                            >
                              {link.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {showCategoriesBlock && (
                  <div>
                    <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                      {categoriesTitle}
                    </h3>
                    <ul className="space-y-3 text-sm">
                      {categories.slice(0, 6).map((category) => (
                        <li key={category.id}>
                          <NavLink
                            href={`/products?category=${category.slug}`}
                            locale={locale}
                            className="transition-colors hover:text-teal"
                          >
                            {pick(category.name, locale)}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showContactBlock && (
                  <div>
                    <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
                      {contactTitle}
                    </h3>
                    <ul className="space-y-3 text-sm">
                      {settings?.email && (
                        <li className="flex items-start gap-2.5">
                          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <a href={`mailto:${settings.email}`} className="break-all hover:text-teal">
                            {settings.email}
                          </a>
                        </li>
                      )}
                      {settings?.phone && (
                        <li className="flex items-start gap-2.5">
                          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span>{settings.phone}</span>
                        </li>
                      )}
                      {contactAddress && (
                        <li className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                          <span>{contactAddress}</span>
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {showNewsletter && (
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h3 className="text-base font-bold text-white">{newsletterTitle}</h3>
              <p className="mt-1 text-sm text-slate-400">{newsletterDesc}</p>
            </div>
            <NewsletterForm />
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p>{copyright}</p>
            {legalLinks.length > 0 && (
              <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {legalLinks.map((link, index) => (
                  <NavLink
                    key={link.id || `${link.url}-${index}`}
                    href={link.url}
                    locale={locale}
                    newTab={link.newTab}
                    className="transition-colors hover:text-teal"
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            )}
          </div>
          <a href="#top" className="inline-flex shrink-0 items-center gap-1.5 hover:text-teal">
            {t('backToTop')}
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
