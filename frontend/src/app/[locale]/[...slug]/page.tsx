import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'

import { PageRenderer } from '@/components/page-renderer'
import { fetchPayload } from '@/lib/payload'
import type { Locale, Page, Product } from '@/lib/types'

// CMS pages are created/edited in Payload at any time, so resolve pages,
// metadata and products per request instead of serving a cached 60s snapshot
// (which would briefly return 404 for a freshly created page or its locale).
export const dynamic = 'force-dynamic'

const FRESH = { cache: 'no-store', revalidate: 0 } as const

async function getPages(locale: string): Promise<Page[]> {
  const response = await fetchPayload<{ docs: Page[] }>(
    'pages',
    locale,
    { limit: 100, sort: 'sortOrder' },
    { docs: [] },
    FRESH,
  )
  return response.docs || []
}

async function getProducts(locale: string): Promise<Product[]> {
  const response = await fetchPayload<{ docs: Product[] }>(
    'products',
    locale,
    { limit: 100, sort: 'sortOrder' },
    { docs: [] },
    FRESH,
  )
  return response.docs || []
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const pages = await getPages(locale)
  const page = pages.find((item) => item.slug === slug.join('/'))
  if (!page) return { title: 'Page' }
  const title = locale === 'zh' ? page.titleZh || page.titleEn : page.titleEn
  return { title, description: title }
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const path = slug.join('/')

  const [pages, products] = await Promise.all([getPages(locale), getProducts(locale)])
  const page = pages.find((item) => item.slug === path)
  if (!page) notFound()

  return (
    <PageRenderer
      blocks={page.layout || []}
      locale={locale as Locale}
      products={products}
    />
  )
}
