'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface FeatureTabItem {
  id?: string
  tab: string
  heading: string
  body: string
  image: string
}

export function FeatureTabs({ items }: { items: FeatureTabItem[] }) {
  const [active, setActive] = useState(0)
  if (items.length === 0) return null
  const current = items[active]

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
      <div className="flex flex-col gap-2">
        {items.map((item, index) => (
          <button
            key={item.id || index}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              'group relative rounded-2xl border px-5 py-4 text-left transition-all duration-300',
              active === index
                ? 'border-teal bg-teal/5 shadow-sm'
                : 'border-slate-200/70 bg-white hover:border-teal/40',
            )}
          >
            <span
              className={cn(
                'text-sm font-bold transition-colors',
                active === index ? 'text-teal' : 'text-slate-600 group-hover:text-navy',
              )}
            >
              {item.tab}
            </span>
            {active === index && (
              <span className="absolute bottom-3 right-4 h-1.5 w-1.5 rounded-full bg-teal" />
            )}
          </button>
        ))}
      </div>

      <div key={active} className="reveal-up">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-slate-50">
          {current.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.image} alt={current.heading} className="aspect-[16/9] w-full object-cover" />
          ) : (
            <div className="aspect-[16/9] w-full bg-gradient-to-br from-navy to-teal" />
          )}
        </div>
        <div className="mt-8 max-w-2xl">
          <h3 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{current.heading}</h3>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{current.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Tab ${index + 1}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-1.5 rounded-full transition-all before:absolute before:-inset-x-1.5 before:-inset-y-3 before:content-['']",
                  active === index ? 'w-8 bg-teal' : 'w-3 bg-slate-300 hover:bg-slate-400',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
