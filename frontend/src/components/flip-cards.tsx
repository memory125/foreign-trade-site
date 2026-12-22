'use client'

import { useState } from 'react'
import { ArrowRight, Check, Cog, Globe2, Search, ShieldCheck, Sparkles, Star, TrendingUp, Truck, Zap } from 'lucide-react'

import { cn } from '@/lib/utils'

const icons = {
  check: Check,
  shield: ShieldCheck,
  truck: Truck,
  cog: Cog,
  globe: Globe2,
  chart: TrendingUp,
  bolt: Zap,
  sparkles: Sparkles,
  star: Star,
  search: Search,
} as const

export interface FlipCardItem {
  id?: string
  title: string
  front: string
  back: string
  icon: string
  href: string
}

export function FlipCards({
  items,
  columns,
  linkLabel,
}: {
  items: FlipCardItem[]
  columns: string
  linkLabel: string
}) {
  const [flipped, setFlipped] = useState<number | null>(null)

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-5',
        columns === '2' && 'sm:grid-cols-2',
        columns === '4' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {items.map((item, index) => {
        const Icon = icons[item.icon as keyof typeof icons] || Check
        const isFlipped = flipped === index
        return (
          <div
            key={item.id || index}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            onClick={() => setFlipped(isFlipped ? null : index)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setFlipped(isFlipped ? null : index)
              }
            }}
            className="group h-64 cursor-pointer [perspective:1400px] focus:outline-none"
          >
            <div
              className={cn(
                'relative h-full w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)]',
                isFlipped && '[transform:rotateY(180deg)]',
              )}
            >
              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm [backface-visibility:hidden]">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-navy">{item.title}</h3>
                  {item.front && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.front}</p>
                  )}
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-colors group-hover:border-teal group-hover:text-teal">
                  <span className="text-base leading-none">+</span>
                </span>
              </div>

              <div className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-navy p-7 text-white shadow-xl shadow-navy/20 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
                    {item.title}
                  </span>
                  {item.back && (
                    <p className="mt-5 text-sm leading-relaxed text-slate-200">{item.back}</p>
                  )}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-2 py-2 text-sm font-semibold text-teal transition-colors hover:text-white"
                  >
                    {linkLabel}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                    {item.title}
                  </span>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
