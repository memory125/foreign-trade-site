'use client'

import { useRef } from 'react'
import { Cog, Globe2, ShieldCheck, Sparkles, Zap } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface SpotlightItem {
  id?: string
  title: string
  description: string
  icon: string
}

const icons: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  globe: Globe2,
  bolt: Zap,
  cog: Cog,
}

export function SpotlightCards({ items }: { items: SpotlightItem[] }) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => {
        const Icon = icons[item.icon] || Sparkles
        return (
          <div
            key={item.id || index}
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
              event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
            }}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(220px_circle_at_var(--x,50%)_var(--y,50%),rgba(20,184,166,0.12),transparent_70%)]" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="relative mt-6 text-base font-bold text-navy">{item.title}</h3>
            <p className={cn('relative mt-2 text-sm leading-relaxed text-muted-foreground')}>
              {item.description}
            </p>
          </div>
        )
      })}
    </div>
  )
}
