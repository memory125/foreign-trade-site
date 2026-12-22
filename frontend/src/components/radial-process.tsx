'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cog,
  FileText,
  Globe2,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'

export interface RadialProcessItem {
  id?: string
  title: string
  description: string
  icon: string
}

const icons: Record<string, LucideIcon> = {
  check: Check,
  search: Search,
  file: FileText,
  sparkles: Sparkles,
  shield: ShieldCheck,
  cog: Cog,
  truck: Truck,
  globe: Globe2,
}

const RADIUS = 40

export function RadialProcess({
  items,
  centerLabel,
  locale,
}: {
  items: RadialProcessItem[]
  centerLabel: string
  locale: 'en' | 'zh'
}) {
  const [active, setActive] = useState(0)
  const count = items.length
  const current = items[Math.min(active, Math.max(count - 1, 0))]
  const Icon = current ? icons[current.icon] || Check : Check

  if (count === 0) return null

  const points = items.map((_, index) => {
    const rad = ((-90 + (360 / count) * index) * Math.PI) / 180
    return {
      x: 50 + RADIUS * Math.cos(rad),
      y: 50 + RADIUS * Math.sin(rad),
    }
  })

  const go = (step: number) => setActive((step + count) % count)

  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
      {/* Wheel */}
      <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px]">
        <div
          className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_center,rgba(13,148,136,0.14),transparent_68%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-[10%] animate-orbit rounded-full border border-dashed border-teal/40"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-[24%] rounded-full border border-dashed border-slate-200"
          aria-hidden
        />

        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden
        >
          {points.map((point, index) => (
            <line
              key={index}
              x1="50"
              y1="50"
              x2={point.x}
              y2={point.y}
              strokeWidth={index === active ? 0.7 : 0.35}
              className={cn(
                'transition-all duration-300',
                index === active ? 'stroke-teal' : 'stroke-slate-200',
              )}
              strokeDasharray={index === active ? undefined : '1.6 1.6'}
            />
          ))}
        </svg>

        {/* Centre hub */}
        <div className="absolute left-1/2 top-1/2 flex h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-navy text-center text-white shadow-[0_30px_70px_-30px_rgba(11,26,46,0.85)]">
          {centerLabel && (
            <span className="px-2 text-[10px] font-bold uppercase tracking-[0.2em] text-teal sm:text-[11px]">
              {centerLabel}
            </span>
          )}
          <span key={active} className="reveal-up mt-1 text-3xl font-black leading-none sm:text-[2.6rem]">
            {String(active + 1).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-slate-400">
            / {String(count).padStart(2, '0')}
          </span>
        </div>

        {/* Nodes */}
        {items.map((item, index) => {
          const NodeIcon = icons[item.icon] || Check
          const point = points[index]
          const isActive = index === active
          return (
            <button
              key={item.id || index}
              type="button"
              title={item.title}
              aria-label={`${index + 1}. ${item.title}`}
              aria-pressed={isActive}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              className={cn(
                'absolute z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-white transition-all duration-300 sm:h-[3.4rem] sm:w-[3.4rem]',
                isActive
                  ? 'scale-110 border-teal bg-teal text-white shadow-[0_16px_34px_-12px_rgba(13,148,136,0.7)]'
                  : 'border-slate-200 text-navy shadow-[0_12px_26px_-16px_rgba(11,26,46,0.55)] hover:border-teal hover:text-teal',
              )}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              <NodeIcon className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" />
            </button>
          )
        })}
      </div>

      {/* Detail panel */}
      <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/80 p-7 sm:p-10">
        <div key={active} className="reveal-up">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-teal">
            {locale === 'zh' ? '步骤' : 'Step'} {String(active + 1).padStart(2, '0')}
          </span>
          <div className="mt-5 flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-teal/10 text-teal">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-[1.85rem]">
              {current.title}
            </h3>
          </div>
          {current.description && (
            <p className="mt-5 min-h-[5.25rem] text-base leading-relaxed text-slate-600">{current.description}</p>
          )}
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-6">
          <div className="flex items-center gap-1.5">
            {items.map((item, index) => (
              <button
                key={item.id || index}
                type="button"
                aria-label={`${locale === 'zh' ? '跳至步骤' : 'Go to step'} ${index + 1}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-1.5 rounded-full transition-all duration-300 before:absolute before:-inset-x-0.5 before:-inset-y-3 before:content-['']",
                  index === active ? 'w-7 bg-teal' : 'w-2.5 bg-slate-300 hover:bg-slate-400',
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={locale === 'zh' ? '上一步' : 'Previous step'}
              onClick={() => go(active - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy transition hover:border-teal hover:text-teal"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={locale === 'zh' ? '下一步' : 'Next step'}
              onClick={() => go(active + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white transition hover:bg-teal"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
