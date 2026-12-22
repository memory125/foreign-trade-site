'use client'

import { useState } from 'react'
import { Check, Info, PackageCheck, Ship, UserRound } from 'lucide-react'

import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface IncotermsPhase {
  id?: string
  label: string
}

export interface IncotermsCost {
  id?: string
  label: string
  sellerPays: boolean
}

export interface IncotermsItem {
  id?: string
  code: string
  name: string
  description: string
  sellerCostTo: number
  riskAt: number
  costs: IncotermsCost[]
}

export interface IncotermsGuideProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  sellerLabel: string
  buyerLabel: string
  costTitle: string
  riskTitle: string
  handlesTitle: string
  sellerPays: string
  buyerPays: string
  phases: IncotermsPhase[]
  items: IncotermsItem[]
  note: string
}

function clamp(value: number) {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, value))
}

export function IncotermsGuide({
  locale,
  eyebrow,
  heading,
  subheading,
  sellerLabel,
  buyerLabel,
  costTitle,
  riskTitle,
  handlesTitle,
  sellerPays,
  buyerPays,
  phases,
  items,
  note,
}: IncotermsGuideProps) {
  const [active, setActive] = useState(0)

  if (!items.length) return null

  const zh = locale === 'zh'
  const activeIndex = Math.min(active, items.length - 1)
  const item = items[activeIndex]
  const sellerPct = clamp(item.sellerCostTo)
  const buyerPct = Math.max(0, 100 - sellerPct)
  const riskPct = clamp(item.riskAt)
  const riskLabelTransform =
    riskPct > 80 ? 'translateX(-100%)' : riskPct < 20 ? 'translateX(0)' : 'translateX(-50%)'
  const phaseList = phases.length > 0 ? phases : [{ label: '—' }]

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div
        className="pointer-events-none absolute -right-40 top-24 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        {/* Incoterm tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label={zh ? '贸易术语' : 'Incoterms'}
        >
          {items.map((entry, index) => {
            const isActive = index === activeIndex
            return (
              <button
                key={entry.id || entry.code || index}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`incoterm-tab-${entry.code}`}
                onClick={() => setActive(index)}
                className={cn(
                  'group flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition-all duration-300 sm:px-5',
                  isActive
                    ? 'border-navy bg-navy text-white shadow-[0_24px_50px_-30px_rgba(11,26,46,0.9)]'
                    : 'border-slate-200 bg-white text-navy hover:border-teal/40 hover:shadow-md',
                )}
              >
                <span
                  className={cn(
                    'text-base font-black tracking-tight sm:text-lg',
                    isActive ? 'text-teal' : 'text-navy',
                  )}
                >
                  {entry.code}
                </span>
                <span
                  className={cn(
                    'text-xs font-bold sm:text-sm',
                    isActive ? 'text-slate-200' : 'text-slate-500',
                  )}
                >
                  {entry.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Detail card */}
        <div
          key={activeIndex}
          className="reveal-up mt-6 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_50px_110px_-70px_rgba(11,26,46,0.65)] lg:grid-cols-[0.88fr_1.12fr]"
        >
          {/* Terms + responsibilities */}
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-teal">
                  <PackageCheck className="h-3.5 w-3.5" />
                  {zh ? '贸易术语' : 'Incoterms 2020'}
                </span>
                <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-[1.75rem]">
                  {item.name}
                </h3>
              </div>
              <span
                aria-hidden
                className="hidden text-5xl font-black leading-none tracking-tighter text-slate-100 sm:block"
              >
                {item.code}
              </span>
            </div>

            {item.description && (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
            )}

            {/* Legend chips */}
            <div className="mt-7 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1.5 text-[11px] font-bold text-teal">
                <Check className="h-3 w-3" strokeWidth={3} />
                {sellerPays}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1.5 text-[11px] font-bold text-sky-700">
                <UserRound className="h-3 w-3" />
                {buyerPays}
              </span>
            </div>

            {/* Cost rows */}
            <p className="mt-7 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
              {handlesTitle}
            </p>
            <ul className="mt-3 space-y-2">
              {(item.costs || []).map((cost, index) => (
                <li
                  key={cost.id || index}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                >
                  <span className="text-sm font-bold text-navy">{cost.label}</span>
                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider',
                      cost.sellerPays ? 'bg-teal/10 text-teal' : 'bg-sky-100 text-sky-700',
                    )}
                  >
                    {cost.sellerPays ? (
                      <Check className="h-3 w-3" strokeWidth={3} />
                    ) : (
                      <UserRound className="h-3 w-3" />
                    )}
                    {cost.sellerPays ? sellerLabel : buyerLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Journey board */}
          <div className="relative overflow-hidden bg-navy p-6 text-white sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" aria-hidden />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-teal/20 blur-[90px]"
              aria-hidden
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-teal">
                  <Ship className="h-4 w-4" />
                  {costTitle}
                </p>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-teal" />
                    {sellerLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    {buyerLabel}
                  </span>
                </div>
              </div>

              <div className="relative mt-8 pb-11">
                {/* Phase track */}
                <div className="relative">
                  <div
                    className="absolute left-0 right-0 top-[7px] h-0.5 rounded-full bg-white/10"
                    aria-hidden
                  />
                  <div
                    className="relative grid gap-1"
                    style={{
                      gridTemplateColumns: `repeat(${phaseList.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {phaseList.map((phase, index) => {
                      const position =
                        phaseList.length > 1 ? (index / (phaseList.length - 1)) * 100 : 0
                      const reached = position <= sellerPct + 0.01
                      return (
                        <div
                          key={phase.id || index}
                          className="flex flex-col items-center text-center"
                        >
                          <span
                            className={cn(
                              'relative z-[1] h-4 w-4 rounded-full border-2 transition-colors duration-500',
                              reached
                                ? 'border-teal bg-teal shadow-[0_0_0_4px_rgba(20,184,166,0.2)]'
                                : 'border-sky-400 bg-navy shadow-[0_0_0_4px_rgba(56,189,248,0.15)]',
                            )}
                          />
                          <span className="mt-2.5 block max-w-[5.5rem] text-[10px] font-bold leading-tight text-slate-300">
                            {phase.label}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Lanes */}
                <div className="mt-7 space-y-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3 text-[10px] font-black uppercase tracking-[0.14em]">
                      <span className="text-teal">{sellerPays}</span>
                      <span className="tabular-nums text-slate-300">{sellerPct}%</span>
                    </div>
                    <div className="relative h-3.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        data-testid="incoterm-seller-bar"
                        className="h-full rounded-full bg-gradient-to-r from-teal to-emerald-400 shadow-[0_0_18px_rgba(20,184,166,0.55)] transition-[width] duration-700 ease-out"
                        style={{ width: `${sellerPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3 text-[10px] font-black uppercase tracking-[0.14em]">
                      <span className="text-sky-400">{buyerPays}</span>
                      <span className="tabular-nums text-slate-300">{buyerPct}%</span>
                    </div>
                    <div className="relative h-3.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        data-testid="incoterm-buyer-bar"
                        className="absolute top-0 h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.45)] transition-all duration-700 ease-out"
                        style={{ left: `${sellerPct}%`, width: `${buyerPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Risk transfer marker */}
                <div
                  className="pointer-events-none absolute inset-y-0 z-10"
                  style={{ left: `${riskPct}%` }}
                  data-testid="incoterm-risk-marker"
                  data-risk={riskPct}
                >
                  <span
                    className="absolute left-0 top-1 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px] bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]"
                    aria-hidden
                  />
                  <span
                    className="absolute left-0 top-1 bottom-0 w-px -translate-x-1/2 border-l border-dashed border-amber-300/80"
                    aria-hidden
                  />
                  <span
                    className="absolute bottom-0 whitespace-nowrap rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black tracking-wide text-navy shadow-[0_10px_24px_-12px_rgba(251,191,36,0.9)]"
                    style={{ transform: riskLabelTransform }}
                  >
                    {riskTitle} · {riskPct}%
                  </span>
                </div>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {sellerLabel}
                  </p>
                  <p className="mt-1 text-2xl font-black leading-none text-teal">{sellerPct}%</p>
                  <p className="mt-1 text-[10px] font-medium leading-snug text-slate-400">
                    {zh ? '旅程中由卖方承担的费用' : 'of journey costs borne by seller'}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {buyerLabel}
                  </p>
                  <p className="mt-1 text-2xl font-black leading-none text-sky-400">{buyerPct}%</p>
                  <p className="mt-1 text-[10px] font-medium leading-snug text-slate-400">
                    {zh ? '旅程中由买方承担的费用' : 'of journey costs borne by buyer'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {note && (
          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
            {note}
          </p>
        )}
      </div>
    </section>
  )
}
