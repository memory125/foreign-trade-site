'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export interface VerticalTabItem {
  id?: string
  tab: string
  title: string
  body: string
  image: string
  bullets: string[]
  href: string
}

export function VerticalTabs({ items, linkLabel }: { items: VerticalTabItem[]; linkLabel: string }) {
  const [active, setActive] = useState(0)
  const current = items[active]

  if (!current) return null

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_1fr] lg:gap-14">
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((item, index) => {
          const selected = index === active
          return (
            <button
              key={item.id || index}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={selected}
              className={cn(
                'group relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-300 lg:shrink',
                selected
                  ? 'bg-navy text-white shadow-[0_16px_40px_-28px_rgba(11,26,46,0.9)]'
                  : 'text-slate-600 hover:bg-slate-100',
              )}
            >
              <span
                className={cn(
                  'text-[10px] font-black tracking-[0.16em]',
                  selected ? 'text-teal' : 'text-slate-400',
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="whitespace-nowrap text-sm font-bold lg:whitespace-normal">{item.tab}</span>
              <ArrowRight
                className={cn(
                  'ml-auto hidden h-4 w-4 shrink-0 transition-all duration-300 lg:block',
                  selected ? 'translate-x-0 text-teal opacity-100' : '-translate-x-1 opacity-0',
                )}
              />
            </button>
          )
        })}
      </div>

      <div key={active} className="reveal-up overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_30px_80px_-60px_rgba(11,26,46,0.55)]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="product-frame relative aspect-[4/3] overflow-hidden bg-slate-100 lg:aspect-auto lg:min-h-[420px]">
            {current.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.image} alt={current.title || current.tab} loading="lazy" className="h-full w-full object-cover" />
            ) : null}
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">{current.tab}</span>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
              {current.title || current.tab}
            </h3>
            {current.body && (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">{current.body}</p>
            )}
            {current.bullets.length > 0 && (
              <ul className="mt-6 space-y-2.5">
                {current.bullets.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-slate-700">{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
            {current.href && (
              <Link
                href={current.href}
                className="mt-8 inline-flex w-fit items-center gap-2 py-2 text-sm font-bold text-navy transition-colors hover:text-teal"
              >
                {linkLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
