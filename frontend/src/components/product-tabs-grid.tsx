'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export interface TabProduct {
  id?: string
  name: string
  category: string
  summary: string
  image: string
  href: string
}

export function ProductTabsGrid({
  items,
  allLabel,
}: {
  items: TabProduct[]
  allLabel: string
}) {
  const categories = [...new Set(items.map((item) => item.category))]
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? items : items.filter((item) => item.category === active)

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {['all', ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              'rounded-full border px-4 py-2 text-xs font-semibold transition',
              active === category
                ? 'border-teal bg-teal text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-teal/50 hover:text-teal',
            )}
          >
            {category === 'all' ? allLabel : category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item, index) => (
          <Link
            key={item.id || index}
            href={item.href || '#'}
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-xl"
          >
            <div className="product-frame aspect-[4/3]">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.name} className="h-full w-full" loading="lazy" />
              ) : null}
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-teal">{item.category}</p>
              <h3 className="mt-2 flex items-center justify-between text-base font-bold text-navy">
                {item.name}
                <ArrowUpRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
