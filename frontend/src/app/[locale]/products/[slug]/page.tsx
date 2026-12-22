import type { Metadata } from 'next'
import { ArrowRight, Check, Clock3, PackageCheck, ShieldCheck } from 'lucide-react'
import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { ProductCard } from '@/components/product-card'
import { ProductGallery } from '@/components/product-gallery'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { fetchPayload } from '@/lib/payload'
import {
  isCategory,
  pick,
  type Category,
  type Locale,
  type Product,
} from '@/lib/types'

async function getAllProducts(locale: string): Promise<Product[]> {
  const response = await fetchPayload<{ docs: Product[] }>(
    'products',
    locale,
    { limit: 100, sort: 'sortOrder' },
    { docs: [] },
  )
  return response.docs || []
}

export async function generateStaticParams() {
  const products = await getAllProducts('en')
  return products.flatMap((product) =>
    ['en', 'zh'].map((locale) => ({ locale, slug: product.slug })),
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const products = await getAllProducts(locale)
  const product = products.find((item) => item.slug === slug)
  if (!product) return { title: 'Product' }
  return {
    title: pick(product.name, locale as Locale),
    description: pick(product.summary, locale as Locale),
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'products' })
  const tc = await getTranslations({ locale, namespace: 'common' })

  const products = await getAllProducts(locale)
  const product = products.find((item) => item.slug === slug)
  if (!product) notFound()

  const category = isCategory(product.category) ? product.category : null
  const related = products
    .filter((item) => item.id !== product.id && isCategory(item.category) && category && item.category.id === category.id)
    .slice(0, 4)

  return (
    <>
      <div className="border-b border-slate-100 bg-slate-50/60">
        <div className="container-shell py-5">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-teal">{tc('backHome')}</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-teal">{t('label')}</Link>
            <span>/</span>
            <span className="font-semibold text-navy">{pick(product.name, locale as Locale)}</span>
          </nav>
        </div>
      </div>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <ProductGallery product={product} locale={locale as Locale} />

            <div>
              <div className="flex flex-wrap items-center gap-2">
                {category && (
                  <Link href={`/products?category=${category.slug}`}>
                    <Badge variant="default">{pick(category.name, locale as Locale)}</Badge>
                  </Link>
                )}
                {product.featured && <Badge variant="navy">Featured</Badge>}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
                {pick(product.name, locale as Locale)}
              </h1>
              <p className="mt-3 text-sm font-medium text-muted-foreground">
                {t('sku')}: <span className="font-bold text-navy">{product.sku}</span>
              </p>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                {pick(product.summary, locale as Locale)}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <InfoTile icon={PackageCheck} label={t('moq')} value={product.moq || '—'} />
                <InfoTile icon={Clock3} label={t('leadTime')} value={pick(product.leadTime, locale as Locale) || '—'} />
                <InfoTile icon={ShieldCheck} label={t('certifications')} value={product.certifications || '—'} />
              </div>

              {product.features && product.features.length > 0 && (
                <div className="mt-10">
                  <h2 className="text-lg font-bold text-navy">{t('features')}</h2>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                          <Check className="h-3 w-3" />
                        </span>
                        {locale === 'zh' ? feature.textZh || feature.textEn : feature.textEn}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-10 rounded-2xl border border-teal/20 bg-teal-50/50 p-6">
                <h2 className="text-base font-bold text-navy">{t('specs')}</h2>
                <div className="mt-4 divide-y divide-slate-200/80">
                  {(product.specs || []).map((spec, index) => (
                    <div key={index} className="flex items-center justify-between gap-6 py-3 text-sm">
                      <span className="text-muted-foreground">
                        {locale === 'zh' ? spec.labelZh || spec.labelEn : spec.labelEn}
                      </span>
                      <span className="text-right font-semibold text-navy">
                        {locale === 'zh' ? spec.valueZh || spec.valueEn : spec.valueEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
                <Link href={`/contact?product=${encodeURIComponent(product.slug)}`}>
                  {t('inquiryCta')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-slate-50">
          <div className="container-shell">
            <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">{t('related')}</h2>
            <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} locale={locale as Locale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function InfoTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof PackageCheck
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-semibold text-teal">
        <Icon className="h-4 w-4" />
        {label}
      </div>
      <p className="mt-2 text-sm font-bold text-navy">{value}</p>
    </div>
  )
}
