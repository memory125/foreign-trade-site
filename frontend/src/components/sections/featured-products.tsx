import { ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { Link } from '@/i18n/navigation'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'
import type { Locale, Product } from '@/lib/types'

export async function FeaturedProducts({
  products,
  locale,
}: {
  products: Product[]
  locale: Locale
}) {
  const t = await getTranslations('home')
  const tc = await getTranslations('common')

  return (
    <section className="section-pad relative bg-slate-50/70">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            label={t('featuredLabel')}
            title={t('featuredTitle')}
            description={t('featuredDesc')}
          />
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-teal hover:underline"
          >
            <span>{tc('viewAll')}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  )
}
