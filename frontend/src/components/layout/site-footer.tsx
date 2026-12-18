import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { getLocale, getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { pick, type Category, type Page, type SiteSettings } from '@/lib/types'
import { NewsletterForm } from './newsletter-form'
import { Logo } from './logo'

interface FooterProps {
  settings: SiteSettings | null
  categories: Category[]
  pages: Page[]
}

export async function SiteFooter({ settings, categories, pages = [] }: FooterProps) {
  const t = await getTranslations('footer')
  const tn = await getTranslations('nav')
  const locale = await getLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="[&_span]:!text-white [&_a]:!text-white">
              <Logo locale={locale} />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              {pick(settings?.tagline, locale) || t('tagline')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(settings?.socialLinks || []).map((social) => (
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
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              {t('quickLinks')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-teal">{tn('home')}</Link></li>
              <li><Link href="/products" className="hover:text-teal">{tn('products')}</Link></li>
              <li><Link href="/about" className="hover:text-teal">{tn('about')}</Link></li>
              <li><Link href="/contact" className="hover:text-teal">{tn('contact')}</Link></li>
              {pages.map((page) => (
                <li key={page.id}>
                  <Link href={`/${page.slug}`} className="hover:text-teal">
                    {locale === 'zh' ? page.titleZh || page.titleEn : page.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              {t('categories')}
            </h3>
            <ul className="space-y-3 text-sm">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link href={`/products?category=${category.slug}`} className="hover:text-teal">
                    {pick(category.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              {t('contact')}
            </h3>
            <ul className="space-y-3 text-sm">
              {settings?.email && (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <a href={`mailto:${settings.email}`} className="break-all hover:text-teal">{settings.email}</a>
                </li>
              )}
              {settings?.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{settings.phone}</span>
                </li>
              )}
              {settings?.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>{pick(settings.address, locale)}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="text-base font-bold text-white">{t('newsletter')}</h3>
            <p className="mt-1 text-sm text-slate-400">{t('newsletterDesc')}</p>
          </div>
          <NewsletterForm />
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {pick(settings?.companyName, locale) || 'NovaTrade'}. {t('copyright')}</p>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-teal">
            {t('backToTop')}
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
