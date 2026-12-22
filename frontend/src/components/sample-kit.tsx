'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Box,
  Boxes,
  Check,
  Cpu,
  Layers,
  Minus,
  Package,
  PackageOpen,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface SampleKitItem {
  id?: string
  name: string
  sku: string
  category: string
  finish: string
  description: string
  weight: number
  leadDays: number
  icon: string
  tone: string
  featured: boolean
}

export interface SampleKitProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  kitLabel: string
  kitHint: string
  samplesLabel: string
  samplesUnit: string
  piecesLabel: string
  weightLabel: string
  weightUnit: string
  leadLabel: string
  leadDaysUnit: string
  emptyTitle: string
  emptyText: string
  featuredLabel: string
  maxSamples: number
  maxQty: number
  samples: SampleKitItem[]
  button?: { label: string; href: string }
  note: string
}

const SAMPLE_ICONS: Record<string, typeof Package> = {
  package: Package,
  layers: Layers,
  sparkles: Sparkles,
  cpu: Cpu,
  roll: Boxes,
  box: Box,
}

const TONE_TILES: Record<string, string> = {
  teal: 'from-teal-400 to-emerald-500',
  sky: 'from-sky-400 to-blue-500',
  amber: 'from-amber-400 to-orange-500',
  violet: 'from-violet-400 to-fuchsia-500',
  rose: 'from-rose-400 to-pink-500',
}

const TONE_BARS: Record<string, string> = {
  teal: 'from-teal-400 to-emerald-500',
  sky: 'from-sky-400 to-blue-500',
  amber: 'from-amber-400 to-orange-500',
  violet: 'from-violet-400 to-fuchsia-500',
  rose: 'from-rose-400 to-pink-500',
}

function clampInt(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, Math.round(value)))
}

function formatWeight(grams: number) {
  if (!Number.isFinite(grams) || grams <= 0) return '0'
  const kg = grams / 1000
  if (kg >= 10) return kg.toFixed(1)
  if (kg >= 1) return kg.toFixed(1)
  return kg.toFixed(2)
}

function buildHref(base: string, parts: string[]) {
  if (!parts.length) return base
  const separator = base.includes('?') ? '&' : '?'
  return `${base}${separator}kit=${encodeURIComponent(parts.join(','))}`
}

export function SampleKit({
  locale,
  eyebrow,
  heading,
  subheading,
  kitLabel,
  kitHint,
  samplesLabel,
  samplesUnit,
  piecesLabel,
  weightLabel,
  weightUnit,
  leadLabel,
  leadDaysUnit,
  emptyTitle,
  emptyText,
  featuredLabel,
  maxSamples,
  maxQty,
  samples,
  button,
  note,
}: SampleKitProps) {
  const [selected, setSelected] = useState<Record<number, number>>({})

  const limit = clampInt(maxSamples || 3, 1, 6)
  const qtyLimit = clampInt(maxQty || 5, 1, 20)

  const entries = useMemo(
    () =>
      Object.entries(selected)
        .map(([index, qty]) => ({ index: Number(index), qty }))
        .filter((entry) => Number.isInteger(entry.index) && samples[entry.index] && entry.qty > 0)
        .sort((a, b) => a.index - b.index),
    [selected, samples],
  )

  if (!samples.length) return null

  const zh = locale === 'zh'
  const selectedCount = entries.length
  const atLimit = selectedCount >= limit
  const totalPieces = entries.reduce((sum, entry) => sum + entry.qty, 0)
  const totalWeight = entries.reduce(
    (sum, entry) => sum + Math.max(0, Number(samples[entry.index].weight) || 0) * entry.qty,
    0,
  )
  const leadDays = entries.reduce(
    (max, entry) => Math.max(max, Math.max(0, Number(samples[entry.index].leadDays) || 0)),
    0,
  )
  const kitParts = entries.map((entry) => `${samples[entry.index].sku}:${entry.qty}`)

  const toggle = (index: number) => {
    setSelected((current) => {
      if (current[index]) {
        const next = { ...current }
        delete next[index]
        return next
      }
      if (Object.keys(current).length >= limit) return current
      return { ...current, [index]: 1 }
    })
  }

  const setQty = (index: number, qty: number) => {
    setSelected((current) => {
      if (!current[index]) return current
      return { ...current, [index]: clampInt(qty, 1, qtyLimit) }
    })
  }

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -left-28 top-16 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Sample picker */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                {samplesLabel}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold text-slate-500">
                <PackageOpen className="h-3.5 w-3.5 text-teal" />
                {selectedCount} / {limit}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {samples.map((sample, index) => {
                const qty = selected[index]
                const isSelected = Boolean(qty)
                const blocked = !isSelected && atLimit
                const Icon = SAMPLE_ICONS[sample.icon] || Package
                const tile = TONE_TILES[sample.tone] || TONE_TILES.teal
                return (
                  <div
                    key={sample.id || `${sample.sku}-${index}`}
                    className={cn(
                      'flex min-w-0 flex-col rounded-[1.6rem] border bg-white p-4 transition-all duration-300 sm:p-5',
                      isSelected
                        ? 'border-teal shadow-[0_35px_70px_-50px_rgba(13,148,136,0.9)] ring-1 ring-teal/20'
                        : 'border-slate-200 shadow-[0_30px_60px_-55px_rgba(11,26,46,0.45)] hover:border-slate-300',
                      blocked && 'opacity-60',
                    )}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      disabled={blocked}
                      onClick={() => toggle(index)}
                      className="group flex w-full items-start gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50 focus-visible:ring-offset-4 disabled:cursor-not-allowed"
                    >
                      <span
                        className={cn(
                          'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg',
                          tile,
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-1.5">
                          <span className="text-base font-extrabold leading-snug text-navy">
                            {sample.name}
                          </span>
                          {sample.featured && (
                            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-600 ring-1 ring-inset ring-amber-400/30">
                              {featuredLabel}
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block font-mono text-[11px] font-bold tracking-wider text-slate-400">
                          {sample.sku}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                          isSelected
                            ? 'border-teal bg-teal text-white'
                            : 'border-slate-300 bg-white text-transparent group-hover:border-teal/50',
                        )}
                        aria-hidden
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    </button>

                    {(sample.category || sample.finish) && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {sample.category && (
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                            {sample.category}
                          </span>
                        )}
                        {sample.finish && (
                          <span className="rounded-full bg-teal/[0.07] px-2.5 py-1 text-[11px] font-bold text-teal">
                            {sample.finish}
                          </span>
                        )}
                      </div>
                    )}

                    {sample.description && (
                      <p className="mt-3 text-sm leading-relaxed text-slate-500">
                        {sample.description}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-500">
                      <span className="tabular-nums">
                        {Math.max(0, Number(sample.weight) || 0)} g / {zh ? '件' : 'pc'}
                      </span>
                      <span className="tabular-nums">
                        {Math.max(0, Number(sample.leadDays) || 0)} {leadDaysUnit}
                      </span>
                    </div>

                    <div className="mt-auto pt-4">
                      {isSelected ? (
                        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                          <span className="text-[11px] font-black uppercase tracking-[0.14em] text-teal">
                            {zh ? '已选数量' : 'Quantity'}
                          </span>
                          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1">
                            <button
                              type="button"
                              onClick={() => setQty(index, (qty || 1) - 1)}
                              disabled={(qty || 1) <= 1}
                              aria-label={zh ? '减少数量' : 'Decrease quantity'}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy shadow-sm transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-black tabular-nums text-navy">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(index, (qty || 1) + 1)}
                              disabled={(qty || 1) >= qtyLimit}
                              aria-label={zh ? '增加数量' : 'Increase quantity'}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy shadow-sm transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                          <span className="h-1.5 w-16 rounded-full bg-slate-200" aria-hidden />
                          <span
                            className={cn(
                              'text-[11px] font-bold',
                              blocked ? 'text-slate-400' : 'text-teal',
                            )}
                          >
                            {blocked
                              ? zh
                                ? '已达上限'
                                : 'Limit reached'
                              : isSelected
                                ? ''
                                : zh
                                  ? '点击加入套件'
                                  : 'Click to add'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Kit tray */}
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-5 text-white shadow-2xl shadow-navy/25 sm:p-7 lg:sticky lg:top-28">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal/25 blur-[100px]"
              aria-hidden
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-300">
                    <PackageOpen className="h-4 w-4 text-mint" />
                    {kitLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{kitHint}</p>
                </div>
                <span className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-xs font-black tabular-nums text-mint ring-1 ring-inset ring-white/15">
                  {selectedCount}/{limit}
                </span>
              </div>

              {/* Tray visualization */}
              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
                {entries.length === 0 ? (
                  <div className="flex min-h-[10.5rem] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 px-4 py-6 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-mint ring-1 ring-inset ring-white/10">
                      <PackageOpen className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-sm font-extrabold text-white">{emptyTitle}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{emptyText}</p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {entries.map((entry, trayIndex) => {
                      const sample = samples[entry.index]
                      const Icon = SAMPLE_ICONS[sample.icon] || Package
                      const bar = TONE_BARS[sample.tone] || TONE_BARS.teal
                      return (
                        <div
                          key={entry.index}
                          className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-2.5 ring-1 ring-inset ring-white/10 transition-colors"
                          style={{ marginLeft: `${Math.min(trayIndex, 4) * 6}px` }}
                        >
                          <span
                            className={cn(
                              'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md',
                              bar,
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-extrabold text-white">
                              {sample.name}
                            </span>
                            <span className="block font-mono text-[10px] font-bold tracking-wider text-slate-400">
                              {sample.sku}
                            </span>
                          </span>
                          <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-xs font-black tabular-nums text-mint">
                            ×{entry.qty}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Summary stats */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3">
                  <p className="text-xl font-black leading-none tabular-nums text-white">
                    {selectedCount}
                    <span className="ml-1 text-[10px] font-bold text-slate-400">{samplesUnit}</span>
                  </p>
                  <p className="mt-1.5 text-[10px] font-bold uppercase leading-tight tracking-wide text-slate-400">
                    {samplesLabel}
                  </p>
                </div>
                <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3">
                  <p className="text-xl font-black leading-none tabular-nums text-white">
                    {totalPieces}
                    <span className="ml-1 text-[10px] font-bold text-slate-400">
                      {zh ? '件' : 'pcs'}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[10px] font-bold uppercase leading-tight tracking-wide text-slate-400">
                    {piecesLabel}
                  </p>
                </div>
                <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3">
                  <p className="text-xl font-black leading-none tabular-nums text-white">
                    {formatWeight(totalWeight)}
                    <span className="ml-1 text-[10px] font-bold text-slate-400">{weightUnit}</span>
                  </p>
                  <p className="mt-1.5 text-[10px] font-bold uppercase leading-tight tracking-wide text-slate-400">
                    {weightLabel}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
                <span className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                  {leadLabel}
                </span>
                <span className="text-sm font-black tabular-nums text-mint">
                  {selectedCount > 0 ? `${leadDays} ${leadDaysUnit}` : '—'}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {button &&
                  (entries.length > 0 ? (
                    <Button asChild size="lg" className="h-12 w-full rounded-xl">
                      <Link href={buildHref(button.href, kitParts)}>
                        {button.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button size="lg" disabled className="h-12 w-full rounded-xl">
                      {button.label}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  ))}
                {entries.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelected({})}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {zh ? '清空套件' : 'Clear kit'}
                  </button>
                )}
                {note && <p className="text-xs leading-relaxed text-slate-400">{note}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
