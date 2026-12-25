'use client'

import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react'
import {
  ArrowRight,
  Droplets,
  Gauge,
  HeartHandshake,
  Leaf,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Zap,
} from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface EsgMetric {
  id?: string
  label: string
  value: string
  percent: number
  targetPercent: number | null
  note: string
}

export interface EsgAction {
  id?: string
  title: string
  description: string
  icon: string
}

export interface EsgPillar {
  id?: string
  name: string
  icon: string
  value: string
  target: string
  progress: number
  targetLabel: string
  headline: string
  summary: string
  metrics: EsgMetric[]
  actions: EsgAction[]
}

export interface EsgDashboardProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  progressLabel: string
  metricsLabel: string
  actionsLabel: string
  pillars: EsgPillar[]
  button?: { label: string; href: string }
  note: string
}

const ICONS: Record<string, typeof Leaf> = {
  leaf: Leaf,
  recycle: Recycle,
  people: Users,
  energy: Zap,
  water: Droplets,
  sun: Sun,
  shield: ShieldCheck,
  heart: HeartHandshake,
  bolt: Zap,
}

function clampPercent(value: number) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return 0
  return Math.min(100, Math.max(0, numeric))
}

export function EsgDashboard({
  eyebrow,
  heading,
  subheading,
  progressLabel,
  metricsLabel,
  actionsLabel,
  pillars,
  button,
  note,
}: EsgDashboardProps) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const uid = useId().replace(/:/g, '')

  const count = pillars.length
  const safeActive = count > 0 ? Math.min(active, count - 1) : 0
  const pillar = pillars[safeActive]

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (count < 2) return
      let next = index
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = count - 1
      else return
      event.preventDefault()
      setActive(next)
      tabRefs.current[next]?.focus()
    },
    [count],
  )

  if (!pillar) return null

  const PillarIcon = ICONS[pillar.icon] || Leaf
  const progress = Math.round(clampPercent(pillar.progress))

  return (
    <section className="section-pad relative overflow-hidden bg-[#f1f8f4]">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-6 h-[24rem] w-[24rem] rounded-full bg-emerald-400/20 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-teal-400/15 blur-[120px]"
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div
          role="tablist"
          aria-label={metricsLabel}
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {pillars.map((item, index) => {
            const selected = index === safeActive
            const Icon = ICONS[item.icon] || Leaf
            return (
              <button
                key={item.id || `${item.name}-${index}`}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                type="button"
                role="tab"
                id={`esg-tab-${uid}-${index}`}
                aria-selected={selected}
                aria-controls={`esg-panel-${uid}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  'flex min-h-[3.25rem] items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60 focus-visible:ring-offset-2 motion-reduce:transition-none',
                  selected
                    ? 'border-transparent bg-[#0c2a22] text-white shadow-lg shadow-emerald-900/20'
                    : 'border-emerald-100 bg-white text-navy hover:border-emerald-300 hover:bg-emerald-50/40',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                    selected ? 'bg-emerald-400/20 text-emerald-300' : 'bg-emerald-50 text-emerald-600',
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 break-words text-sm font-bold leading-tight">{item.name}</span>
              </button>
            )
          })}
        </div>

        <div
          id={`esg-panel-${uid}`}
          role="tabpanel"
          aria-labelledby={`esg-tab-${uid}-${safeActive}`}
          className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          <div className="relative min-w-0 overflow-hidden rounded-3xl bg-[#0c2a22] p-6 text-white shadow-xl shadow-emerald-900/15 sm:p-8 lg:col-span-5">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/25 blur-[80px]"
            />
            <div className="relative">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5">
                <PillarIcon className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="break-words text-xs font-bold uppercase tracking-[0.14em] text-emerald-100">
                  {pillar.name}
                </span>
              </div>

              <div className="relative mx-auto mt-6 h-44 w-44 sm:h-48 sm:w-48">
                <svg viewBox="0 0 120 120" aria-hidden className="h-full w-full -rotate-90">
                  <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" />
                  <circle
                    cx="60"
                    cy="60"
                    r="46"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="10"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={100 - progress}
                    className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="text-4xl font-black leading-none tabular-nums text-white">{progress}%</span>
                  <span className="mt-2 max-w-[7rem] break-words text-[10px] font-bold uppercase leading-tight tracking-wide text-emerald-200/80">
                    {progressLabel}
                  </span>
                </div>
              </div>

              <div className="mt-6 h-px bg-white/10" />

              <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
                <p className="min-w-0 break-words text-3xl font-black leading-none text-white sm:text-4xl">
                  {pillar.value}
                </p>
                {pillar.target && (
                  <div className="min-w-0 sm:text-right">
                    <p className="break-words text-[10px] font-bold uppercase tracking-wide text-emerald-200/70">
                      {pillar.targetLabel}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-semibold text-emerald-100">{pillar.target}</p>
                  </div>
                )}
              </div>

              {pillar.headline && (
                <h3 className="mt-4 break-words text-lg font-bold leading-snug text-white">{pillar.headline}</h3>
              )}
              {pillar.summary && (
                <p className="mt-2 break-words text-sm leading-relaxed text-emerald-50/70">{pillar.summary}</p>
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Gauge className="h-4 w-4" />
                </span>
                <h3 className="min-w-0 break-words text-base font-extrabold text-navy">{metricsLabel}</h3>
              </div>

              {pillar.metrics.length > 0 && (
                <div className="mt-5 space-y-5">
                  {pillar.metrics.map((metric, index) => {
                    const percent = clampPercent(metric.percent)
                    const hasTarget = typeof metric.targetPercent === 'number' && Number.isFinite(metric.targetPercent)
                    const targetPercent = hasTarget ? clampPercent(metric.targetPercent as number) : null
                    return (
                      <div key={metric.id || `${metric.label}-${index}`} className="min-w-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="min-w-0 break-words text-sm font-bold leading-snug text-navy">{metric.label}</p>
                          <span className="shrink-0 text-base font-black tabular-nums text-navy">{metric.value}</span>
                        </div>
                        <div className="relative mt-2.5 h-2.5 rounded-full bg-[#e8f1ec]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-teal-600 via-emerald-500 to-emerald-400 transition-[width] duration-700 ease-out motion-reduce:transition-none"
                            style={{ width: `${percent}%` }}
                          />
                          {targetPercent !== null && (
                            <span
                              aria-hidden
                              className="absolute top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-[#0c2a22]/60"
                              style={{ left: `calc(${targetPercent}% - 1px)` }}
                            />
                          )}
                        </div>
                        {metric.note && (
                          <p className="mt-2 break-words text-xs leading-relaxed text-slate-500">{metric.note}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {pillar.actions.length > 0 && (
              <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h3 className="min-w-0 break-words text-base font-extrabold text-navy">{actionsLabel}</h3>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {pillar.actions.map((action, index) => {
                    const Icon = ICONS[action.icon] || Leaf
                    return (
                      <div key={action.id || `${action.title}-${index}`} className="flex min-w-0 items-start gap-3">
                        <span
                          className={cn(
                            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                            index % 2 === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600',
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="break-words text-sm font-bold leading-snug text-navy">{action.title}</p>
                          {action.description && (
                            <p className="mt-1 break-words text-xs leading-relaxed text-slate-500 sm:text-sm">
                              {action.description}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {(button || note) && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {button ? (
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-xl bg-emerald-600 px-6 shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 sm:w-auto"
              >
                <Link href={button.href || '/contact'}>
                  {button.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {note && <p className="break-words text-xs leading-relaxed text-slate-500 sm:text-right sm:text-sm">{note}</p>}
          </div>
        )}
      </div>
    </section>
  )
}
