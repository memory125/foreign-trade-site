import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { ProductBrowser } from '@/components/product-browser'
import { fetchPayload } from '@/lib/payload'
import type { Category, Locale, Product } from '@/lib/types'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'products' })
  return { title: t('title'), description: t('desc') }
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string }>
}) {
  const { locale } = await params
  const { category } = await searchParams
  setRequestLocale(locale)

  const [categoryResponse, productResponse] = await Promise.all([
    fetchPayload<{ docs: Category[] }>('categories', locale, { limit: 20, sort: 'sortOrder' }, { docs: [] }),
    fetchPayload<{ docs: Product[] }>('products', locale, { limit: 100, sort: 'sortOrder' }, { docs: [] }),
  ])

  const t = await getTranslations({ locale, namespace: 'products' })
  const categories = categoryResponse.docs || []

  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-slate-50 via-white to-teal-50/40">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="container-shell relative py-16 lg:py-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal">
            <span className="h-px w-7 bg-teal" />
            {t('label')}
          </div>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
            {t('title')}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t('desc')}
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <ProductBrowser
            products={productResponse.docs || []}
            categories={categories}
            locale={locale as Locale}
            initialCategory={category || 'all'}
          />
        </div>
      </section>
    </>
  )
}
