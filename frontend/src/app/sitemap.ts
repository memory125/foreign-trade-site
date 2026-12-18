import type { MetadataRoute } from 'next'

import { routing } from '@/i18n/routing'
import { fetchPayload } from '@/lib/payload'
import type { Page, Product } from '@/lib/types'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
const staticPaths = ['', '/products', '/about', '/contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productResponse, pageResponse] = await Promise.all([
    fetchPayload<{ docs: Product[] }>('products', 'en', { limit: 200, depth: 0 }, { docs: [] }),
    fetchPayload<{ docs: Page[] }>('pages', 'en', { limit: 200, depth: 0 }, { docs: [] }),
  ])

  const paths = [
    ...staticPaths,
    ...(productResponse.docs || []).map((product) => `/products/${product.slug}`),
    ...(pageResponse.docs || []).map((page) => `/${page.slug}`),
  ]

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path.startsWith('/products/') ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : path.startsWith('/products/') ? 0.7 : 0.6,
    })),
  )
}
