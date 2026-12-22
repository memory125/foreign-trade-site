'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { ProductCard } from '@/components/product-card'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { isCategory, pick, type Category, type Locale, type Product } from '@/lib/types'

interface ProductBrowserProps {
  products: Product[]
  categories: Category[]
  locale: Locale
  initialCategory?: string
}

export function ProductBrowser({
  products,
  categories,
  locale,
  initialCategory = 'all',
}: ProductBrowserProps) {
  const t = useTranslations('products')
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      const categorySlug = isCategory(product.category) ? product.category.slug : ''
      const matchesCategory = category === 'all' || categorySlug === category
      const name = `${pick(product.name, locale)} ${product.sku} ${pick(product.summary, locale)}`.toLowerCase()
      return matchesCategory && (!needle || name.includes(needle))
    })
  }, [products, category, query, locale])

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="mr-1 h-4 w-4 text-muted-foreground" />
          <FilterPill active={category === 'all'} onClick={() => setCategory('all')} label={t('filterAll')} />
          {categories.map((item) => (
            <FilterPill
              key={item.id}
              active={category === item.slug}
              onClick={() => setCategory(item.slug)}
              label={pick(item.name, locale)}
            />
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            className="pl-10"
          />
        </div>
      </div>

      <p className="mt-6 text-sm font-medium text-muted-foreground">
        {filtered.length} {t('results')}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center text-sm text-muted-foreground">
          {t('empty')}
        </div>
      )}
    </div>
  )
}

function FilterPill({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
        active
          ? 'border-teal bg-teal text-white shadow-sm shadow-teal/20'
          : 'border-slate-200 bg-white text-slate-600 hover:border-teal/50 hover:text-teal',
      )}
    >
      {label}
    </button>
  )
}
