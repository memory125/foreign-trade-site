'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export interface CaseItem {
  id?: string
  title: string
  client: string
  category: string
  summary: string
  image: string
  href: string
}

export function CaseGrid({ items, allLabel }: { items: CaseItem[]; allLabel: string }) {
  const categories = [...new Set(items.map((item) => item.category))]
  const [active, setActive] = useState('all')
  const filtered = active === 'all' ? items : items.filter((item) => item.category === active)

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive('all')}
          className={cn(
            'rounded-full border px-4 py-2 text-xs font-semibold transition',
            active === 'all'
              ? 'border-teal bg-teal text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-teal/50 hover:text-teal',
          )}
        >
          {allLabel}
        </button>
        {categories.map((category) => (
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
            {category}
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
            <div className="product-frame relative aspect-[4/3]">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.title} className="h-full w-full" loading="lazy" />
              ) : null}
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-navy backdrop-blur">
                {item.category}
              </span>
            </div>
            <div className="p-6">
              {item.client && (
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">{item.client}</p>
              )}
              <h3 className="mt-2 text-lg font-bold leading-snug text-navy transition-colors group-hover:text-teal">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal">
                {allLabel === '全部案例' ? '查看案例' : 'View case'}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
