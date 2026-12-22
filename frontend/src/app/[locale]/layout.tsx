import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { routing } from '@/i18n/routing'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { PreviewBar } from '@/components/preview-bar'
import { fetchPayload } from '@/lib/payload'
import {
  pick,
  type Category,
  type FooterSettings,
  type NavigationSettings,
  type Page,
  type SiteSettings,
} from '@/lib/types'

import '../globals.css'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'common' })
  return {
    title: {
      default: 'NovaTrade · Industrial Supply',
      template: '%s | NovaTrade',
    },
    description: t('madeWith'),
    keywords: ['industrial supplier', 'B2B sourcing', 'manufacturing', 'export', 'foreign trade'],
    openGraph: {
      title: 'NovaTrade · Industrial Supply',
      description: t('madeWith'),
      type: 'website',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const [settings, categories, navigation, footer, pageResponse] = await Promise.all([
    fetchPayload<SiteSettings | null>('globals/site-settings', locale, {}, null),
    fetchPayload<{ docs: Category[] }>(
      'categories',
      locale,
      { limit: 20, sort: 'sortOrder' },
      { docs: [] },
    ),
    fetchPayload<NavigationSettings | null>('globals/navigation', locale, {}, null),
    fetchPayload<FooterSettings | null>('globals/footer', locale, {}, null),
    // Only used as a fallback when the Header Menu / Footer globals are not configured yet.
    fetchPayload<{ docs: Page[] }>(
      'pages',
      locale,
      { limit: 20, sort: 'sortOrder', 'where[showInNavigation][equals]': 'true' },
      { docs: [] },
    ),
  ])
  const navPages = pageResponse.docs || []

  return (
    <html
      lang={locale}
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* Browser extensions (Grammarly, translation tools) inject attributes into
          <html>/<body> before hydration; suppress the resulting false-positive diff. */}
      <body className="min-h-screen bg-white text-navy antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'NovaTrade Industrial Co., Ltd.',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
              email: settings?.email || '',
              telephone: settings?.phone || '',
              address: pick(settings?.address, 'en'),
              contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: settings?.email || '',
                availableLanguage: ['English', 'Chinese'],
              },
            }),
          }}
        />
        <NextIntlClientProvider>
          <span id="top" />
          <SiteHeader navigation={navigation} pages={navPages} />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter
            settings={settings}
            categories={categories.docs || []}
            pages={navPages}
            footer={footer}
          />
          <PreviewBar />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
