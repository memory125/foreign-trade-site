import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { CtaBanner } from '@/components/sections/cta-banner'
import { CategoryGrid } from '@/components/sections/category-grid'
import { FeaturedProducts } from '@/components/sections/featured-products'
import { Hero } from '@/components/sections/hero'
import { StatsBand } from '@/components/sections/stats-band'
import { Testimonials } from '@/components/sections/testimonials'
import { WhyUs } from '@/components/sections/why-us'
import { fetchPayload, mediaUrl } from '@/lib/payload'
import {
  isMedia,
  type Category,
  type Locale,
  type Product,
  type SiteSettings,
  type Testimonial,
} from '@/lib/types'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return {
    title: `${t('title1')} ${t('title2')}`,
    description: t('description'),
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  const [settings, categoryResponse, productResponse, testimonialResponse] = await Promise.all([
    fetchPayload<SiteSettings | null>('globals/site-settings', locale, {}, null),
    fetchPayload<{ docs: Category[] }>('categories', locale, { limit: 20, sort: 'sortOrder' }, { docs: [] }),
    fetchPayload<{ docs: Product[] }>('products', locale, { limit: 100, sort: 'sortOrder' }, { docs: [] }),
    fetchPayload<{ docs: Testimonial[] }>('testimonials', locale, { limit: 8, sort: 'sortOrder' }, { docs: [] }),
  ])

  const categories = categoryResponse.docs || []
  const products = productResponse.docs || []
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const showcase = featured.length ? featured : products.slice(0, 4)
  const heroProduct = products.find((product) => isMedia(product.image))
  const heroImage = heroProduct ? mediaUrl(isMedia(heroProduct.image) ? heroProduct.image : null) : ''

  return (
    <>
      <Hero image={heroImage} />
      <CategoryGrid categories={categories} locale={locale as Locale} />
      <FeaturedProducts products={showcase} locale={locale as Locale} />
      <WhyUs />
      <StatsBand stats={settings?.stats} locale={locale as Locale} />
      <Testimonials testimonials={testimonialResponse.docs || []} locale={locale as Locale} />
      <CtaBanner />
    </>
  )
}
