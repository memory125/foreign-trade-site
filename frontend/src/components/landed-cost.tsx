'use client'

import { useId, useState } from 'react'
import { ArrowRight, Clock, ReceiptText, SlidersHorizontal } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface LandedCostMode {
  id?: string
  name: string
  freight: number
  transitDays: string
  note: string
}

export interface LandedCostProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  currency: string
  defaultProductCost: number
  defaultQuantity: number
  maxQuantity: number
  defaultInsuranceRate: number
  defaultDutyRate: number
  defaultVatRate: number
  defaultHandling: number
  costLabel: string
  quantityLabel: string
  modeLabel: string
  freightLabel: string
  insuranceLabel: string
  dutyLabel: string
  vatLabel: string
  handlingLabel: string
  totalLabel: string
  perUnitLabel: string
  breakdownLabel: string
  transitLabel: string
  modes: LandedCostMode[]
  button?: { label: string; href: string }
  note: string
}

function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function formatMoney(currency: string, value: number, digits = 0) {
  const safe = Number.isFinite(value) ? value : 0
  return `${currency}${safe.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`
}

function RangeControl({
  id,
  label,
  display,
  value,
  min,
  max,
  step,
  color,
  onChange,
}: {
  id: string
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  color: string
  onChange: (value: number) => void
}) {
  const percent = max > min ? clamp(((value - min) / (max - min)) * 100, 0, 100) : 0
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-bold text-navy">
          {label}
        </label>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black tabular-nums text-navy">
          {display}
        </span>
      </div>
      <div className="mt-3 py-1.5">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal/50 focus-visible:ring-offset-4 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-teal [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-teal [&::-webkit-slider-thumb]:shadow-md"
          style={{
            background: `linear-gradient(to right, ${color} 0%, ${color} ${percent}%, #e2e8f0 ${percent}%, #e2e8f0 100%)`,
          }}
        />
      </div>
    </div>
  )
}

export function LandedCost({
  locale,
  eyebrow,
  heading,
  subheading,
  currency,
  defaultProductCost,
  defaultQuantity,
  maxQuantity,
  defaultInsuranceRate,
  defaultDutyRate,
  defaultVatRate,
  defaultHandling,
  costLabel,
  quantityLabel,
  modeLabel,
  freightLabel,
  insuranceLabel,
  dutyLabel,
  vatLabel,
  handlingLabel,
  totalLabel,
  perUnitLabel,
  breakdownLabel,
  transitLabel,
  modes,
  button,
  note,
}: LandedCostProps) {
  const uid = useId().replace(/:/g, '')
  const maxQty = Math.max(100, Math.round(maxQuantity || 5000))
  const initialCost = defaultProductCost > 0 ? defaultProductCost : 18.5
  const maxCost = Math.max(200, Math.ceil(initialCost * 2))
  const [modeIndex, setModeIndex] = useState(0)
  const [unitCost, setUnitCost] = useState(() => clamp(initialCost, 1, maxCost))
  const [quantity, setQuantity] = useState(() => clamp(Math.round(defaultQuantity || 500), Math.min(50, maxQty), maxQty))
  const [dutyRate, setDutyRate] = useState(() => clamp(defaultDutyRate, 0, 30))
  const [vatRate, setVatRate] = useState(() => clamp(defaultVatRate, 0, 30))

  if (!modes.length) return null

  const zh = locale === 'zh'
  const activeMode = modes[Math.min(modeIndex, modes.length - 1)]
  const insuranceRate = clamp(defaultInsuranceRate, 0, 100)
  const handling = Math.max(0, defaultHandling || 0)
  const qty = Math.max(1, quantity)

  const goods = unitCost * qty
  const freight = Math.max(0, activeMode.freight || 0)
  const insurance = (goods + freight) * (insuranceRate / 100)
  const duty = (goods + freight + insurance) * (dutyRate / 100)
  const vat = (goods + freight + insurance + duty) * (vatRate / 100)
  const total = goods + freight + insurance + duty + vat + handling
  const perUnit = total / qty

  const rows = [
    { key: 'goods', label: costLabel, value: goods, color: '#2dd4bf' },
    { key: 'freight', label: freightLabel, value: freight, color: '#38bdf8' },
    { key: 'insurance', label: insuranceLabel, value: insurance, color: '#a5b4fc' },
    { key: 'duty', label: dutyLabel, value: duty, color: '#fbbf24' },
    { key: 'vat', label: vatLabel, value: vat, color: '#fb7185' },
    { key: 'handling', label: handlingLabel, value: handling, color: '#94a3b8' },
  ]
  const share = (value: number) => (total > 0 ? (value / total) * 100 : 0)
  const qtyLabel = zh ? '件' : 'pcs'

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          {/* Controls */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_40px_90px_-65px_rgba(11,26,46,0.55)] sm:p-7">
            <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
              <SlidersHorizontal className="h-4 w-4 text-teal" />
              {modeLabel}
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {modes.map((mode, index) => {
                const isActive = index === Math.min(modeIndex, modes.length - 1)
                return (
                  <button
                    key={mode.id || index}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setModeIndex(index)}
                    className={cn(
                      'min-w-0 rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50',
                      isActive
                        ? 'border-teal bg-teal/[0.06] shadow-[0_20px_45px_-35px_rgba(13,148,136,0.9)]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                    )}
                  >
                    <span className="block truncate text-sm font-extrabold text-navy">{mode.name}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-slate-500">
                      <span className="tabular-nums">{formatMoney(currency, mode.freight)}</span>
                      {mode.transitDays && (
                        <span className="inline-flex items-center gap-1 text-teal">
                          <Clock className="h-3 w-3" />
                          {mode.transitDays}
                        </span>
                      )}
                    </span>
                    {mode.note && (
                      <span className="mt-1 block text-[11px] leading-snug text-slate-400">{mode.note}</span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="my-6 h-px bg-slate-100" />

            <div className="space-y-6">
              <RangeControl
                id={`${uid}-cost`}
                label={costLabel}
                display={formatMoney(currency, unitCost, 2)}
                value={unitCost}
                min={1}
                max={maxCost}
                step={0.5}
                color="#0d9488"
                onChange={(value) => setUnitCost(clamp(value, 1, maxCost))}
              />
              <RangeControl
                id={`${uid}-qty`}
                label={quantityLabel}
                display={`${qty.toLocaleString('en-US')} ${qtyLabel}`}
                value={qty}
                min={Math.min(50, maxQty)}
                max={maxQty}
                step={50}
                color="#0ea5e9"
                onChange={(value) => setQuantity(clamp(Math.round(value), Math.min(50, maxQty), maxQty))}
              />
              <RangeControl
                id={`${uid}-duty`}
                label={dutyLabel}
                display={`${dutyRate.toFixed(1)}%`}
                value={dutyRate}
                min={0}
                max={30}
                step={0.5}
                color="#f59e0b"
                onChange={(value) => setDutyRate(clamp(value, 0, 30))}
              />
              <RangeControl
                id={`${uid}-vat`}
                label={vatLabel}
                display={`${vatRate.toFixed(1)}%`}
                value={vatRate}
                min={0}
                max={30}
                step={0.5}
                color="#0ea5e9"
                onChange={(value) => setVatRate(clamp(value, 0, 30))}
              />
            </div>
          </div>

          {/* Result */}
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-5 text-white shadow-2xl shadow-navy/20 sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal/25 blur-[100px]"
              aria-hidden
            />
            <div className="relative">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                    <ReceiptText className="h-4 w-4 text-mint" />
                    {totalLabel}
                  </p>
                  <p className="mt-3 text-4xl font-black leading-none tracking-tight tabular-nums sm:text-5xl">
                    {formatMoney(currency, total)}
                  </p>
                  <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-xs font-bold text-mint ring-1 ring-inset ring-white/10">
                    <span>{perUnitLabel}</span>
                    <span className="text-white tabular-nums">{formatMoney(currency, perUnit, 2)}</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-right">
                  <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                    {transitLabel}
                  </p>
                  <p className="mt-1 flex items-center justify-end gap-1.5 text-sm font-extrabold text-white">
                    <Clock className="h-3.5 w-3.5 text-mint" />
                    {activeMode.transitDays || '—'}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-400">{activeMode.name}</p>
                </div>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                    {breakdownLabel}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400">
                    {qty.toLocaleString('en-US')} {qtyLabel}
                  </p>
                </div>
                <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-white/10">
                  {rows.map((row) => (
                    <span
                      key={row.key}
                      className="h-full transition-[width] duration-500 motion-reduce:transition-none"
                      style={{ width: `${share(row.value)}%`, backgroundColor: row.color }}
                    />
                  ))}
                </div>
                <dl className="mt-5 space-y-1">
                  {rows.map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-4 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.04]"
                    >
                      <dt className="flex min-w-0 items-center gap-2.5 text-sm font-semibold text-slate-300">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: row.color }}
                        />
                        <span className="truncate">{row.label}</span>
                        <span className="hidden shrink-0 text-[11px] font-medium text-slate-500 sm:inline">
                          {share(row.value).toFixed(0)}%
                        </span>
                      </dt>
                      <dd className="shrink-0 text-sm font-extrabold tabular-nums text-white">
                        {formatMoney(currency, row.value, row.value < 1000 && row.value % 1 !== 0 ? 2 : 0)}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {(button || note) && (
                <div className="mt-7 border-t border-white/10 pt-6">
                  {button && (
                    <Button asChild size="lg" className="h-12 w-full rounded-xl sm:w-auto">
                      <Link href={button.href}>
                        {button.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                  {note && <p className="mt-4 text-xs leading-relaxed text-slate-400">{note}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
