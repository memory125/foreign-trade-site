'use client'

import { useState } from 'react'
import {
  ArrowRight,
  ChevronRight,
  Clock,
  Plane,
  Ship,
  Target,
  TrainFront,
  Truck,
  Zap,
} from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface FreightMode {
  id?: string
  name: string
  code: string
  mode: string
  transitDays: string
  transitValue: number
  costLevel: number
  co2Level: number
  reliability: number
  costFrom: string
  description: string
  bestFor: string
}

export interface FreightCompareProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  origin: string
  destination: string
  originLabel: string
  destinationLabel: string
  transitLabel: string
  costLabel: string
  co2Label: string
  reliabilityLabel: string
  bestForLabel: string
  fromLabel: string
  modes: FreightMode[]
  button?: { label: string; href: string }
  note: string
}

const MODE_META: Record<string, { icon: typeof Ship; tile: string }> = {
  sea: { icon: Ship, tile: 'from-sky-400 to-teal-500' },
  air: { icon: Plane, tile: 'from-violet-400 to-sky-500' },
  rail: { icon: TrainFront, tile: 'from-amber-400 to-orange-500' },
  road: { icon: Truck, tile: 'from-teal-400 to-emerald-500' },
  express: { icon: Zap, tile: 'from-rose-400 to-amber-400' },
}

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function MetricBar({
  label,
  valueText,
  percent,
  color,
}: {
  label: string
  valueText: string
  percent: number
  color: string
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-bold text-slate-500">{label}</span>
        <span className="shrink-0 font-black tabular-nums text-navy">{valueText}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export function FreightCompare({
  eyebrow,
  heading,
  subheading,
  origin,
  destination,
  originLabel,
  destinationLabel,
  transitLabel,
  costLabel,
  co2Label,
  reliabilityLabel,
  bestForLabel,
  fromLabel,
  modes,
  button,
  note,
}: FreightCompareProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!modes.length) return null

  const active = Math.min(activeIndex, modes.length - 1)
  const activeMode = modes[active]
  const meta = MODE_META[activeMode.mode] || MODE_META.sea
  const ActiveIcon = meta.icon

  const maxTransit = Math.max(
    1,
    ...modes.map((mode) => {
      const parsed = Number(mode.transitValue) || Number.parseFloat(mode.transitDays)
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
    }),
  )
  const activeTransit = Math.max(
    1,
    Number(activeMode.transitValue) || Number.parseFloat(activeMode.transitDays) || 1,
  )
  const transitPercent = clamp((activeTransit / maxTransit) * 100, 6, 100)
  const costPercent = clamp((Number(activeMode.costLevel) || 1) / 5, 0, 1) * 100
  const co2Percent = clamp((Number(activeMode.co2Level) || 1) / 5, 0, 1) * 100
  const reliabilityPercent = clamp(Number(activeMode.reliability) || 0, 0, 100)

  return (
    <section className="section-pad relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-[130px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} light />

        {/* Trade lane strip */}
        <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-3 sm:p-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-6">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint/15 ring-1 ring-mint/40 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-mint" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                  {originLabel}
                </span>
                <span className="block truncate text-sm font-extrabold text-white sm:text-base">
                  {origin}
                </span>
              </span>
            </div>

            <div className="relative flex h-10 w-10 items-center justify-center sm:w-36 md:w-52">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                aria-hidden
              >
                <line
                  x1="0"
                  y1="20"
                  x2="100"
                  y2="20"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
                <line
                  x1="0"
                  y1="20"
                  x2="100"
                  y2="20"
                  stroke="#2dd4bf"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="freight-route-line"
                />
              </svg>
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-teal text-white shadow-lg shadow-teal/30 ring-4 ring-[#0d2034] sm:h-9 sm:w-9">
                <ActiveIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </div>

            <div className="flex min-w-0 items-center justify-end gap-2 text-right sm:gap-3">
              <span className="min-w-0">
                <span className="block text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                  {destinationLabel}
                </span>
                <span className="block truncate text-sm font-extrabold text-white sm:text-base">
                  {destination}
                </span>
              </span>
              <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400/15 ring-1 ring-amber-300/40 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Mode selector */}
          <div className="space-y-3">
            {modes.map((mode, index) => {
              const modeMeta = MODE_META[mode.mode] || MODE_META.sea
              const Icon = modeMeta.icon
              const isActive = index === active
              return (
                <button
                  key={mode.id || index}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/60',
                    isActive
                      ? 'border-teal/70 bg-white/[0.09] shadow-[0_30px_60px_-40px_rgba(45,212,191,0.55)]'
                      : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-opacity',
                      modeMeta.tile,
                      isActive ? 'opacity-100' : 'opacity-80 group-hover:opacity-100',
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-extrabold text-white">{mode.name}</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-slate-300">
                        {mode.code}
                      </span>
                    </span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-mint" />
                        {mode.transitDays}
                      </span>
                      {mode.costFrom && (
                        <span>
                          {fromLabel} {mode.costFrom}
                        </span>
                      )}
                    </span>
                  </span>
                  <ChevronRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      isActive ? 'translate-x-0.5 text-mint' : 'text-slate-500',
                    )}
                  />
                </button>
              )
            })}
          </div>

          {/* Active mode detail */}
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-5 text-navy shadow-2xl shadow-black/25 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex min-w-0 items-start gap-4">
                <span
                  className={cn(
                    'flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg',
                    meta.tile,
                  )}
                >
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-teal">
                    {activeMode.code}
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-tight text-navy">
                    {activeMode.name}
                  </h3>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                  {transitLabel}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-lg font-black text-navy">
                  <Clock className="h-4 w-4 text-teal" />
                  {activeMode.transitDays}
                </p>
              </div>
            </div>

            {(activeMode.description || activeMode.costFrom) && (
              <div className="mt-5 space-y-2">
                {activeMode.description && (
                  <p className="text-sm leading-relaxed text-slate-500">{activeMode.description}</p>
                )}
                {activeMode.costFrom && (
                  <p className="text-xs font-bold text-slate-500">
                    {fromLabel}{' '}
                    <span className="text-navy">{activeMode.costFrom}</span>
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 space-y-4">
              <MetricBar
                label={transitLabel}
                valueText={activeMode.transitDays}
                percent={transitPercent}
                color="#0ea5e9"
              />
              <MetricBar
                label={costLabel}
                valueText={`${clamp(Number(activeMode.costLevel) || 1, 1, 5)} / 5`}
                percent={costPercent}
                color="#f59e0b"
              />
              <MetricBar
                label={co2Label}
                valueText={`${clamp(Number(activeMode.co2Level) || 1, 1, 5)} / 5`}
                percent={co2Percent}
                color="#10b981"
              />
              <MetricBar
                label={reliabilityLabel}
                valueText={`${Math.round(reliabilityPercent)}%`}
                percent={reliabilityPercent}
                color="#0d9488"
              />
            </div>

            {activeMode.bestFor && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-teal/[0.06] p-4 ring-1 ring-inset ring-teal/15">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal text-white">
                  <Target className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-teal">
                    {bestForLabel}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-navy">{activeMode.bestFor}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {(button || note) && (
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {note ? (
              <p className="max-w-2xl text-xs leading-relaxed text-slate-400 sm:text-sm">{note}</p>
            ) : (
              <span />
            )}
            {button && (
              <Button asChild size="lg" className="h-12 w-full shrink-0 rounded-xl sm:w-auto">
                <Link href={button.href}>
                  {button.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
