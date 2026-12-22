'use client'

import { useId, useState, type ReactNode } from 'react'
import { ArrowUpRight, Package } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface PlannerPreset {
  id?: string
  name: string
  length: number
  width: number
  height: number
  weight: number
}

export interface PlannerContainer {
  id?: string
  name: string
  label: string
  length: number
  width: number
  height: number
  payload: number
}

export interface ContainerPlannerProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  presetLabel: string
  quantityLabel: string
  containerLabel: string
  resultsTitle: string
  defaultQuantity: number
  maxQuantity: number
  presets: PlannerPreset[]
  containers: PlannerContainer[]
  button?: { label: string; href: string }
  note: string
}

function formatInt(value: number) {
  return Math.round(value).toLocaleString('en-US')
}

function pct(value: number) {
  return Math.max(0, Math.min(100, value))
}

/** Try all six axis-aligned carton orientations and keep the densest one. */
function bestPacking(container: PlannerContainer, preset: PlannerPreset) {
  const dims = [preset.length, preset.width, preset.height]
  const orders: [number, number, number][] = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0],
  ]
  let best = { count: 0, l: dims[0], w: dims[1], h: dims[2] }
  for (const [a, b, c] of orders) {
    const l = dims[a]
    const w = dims[b]
    const h = dims[c]
    const count =
      Math.floor(container.length / l) *
      Math.floor(container.width / w) *
      Math.floor(container.height / h)
    if (count > best.count) best = { count, l, w, h }
  }
  return best
}

export function ContainerPlanner({
  locale,
  eyebrow,
  heading,
  subheading,
  presetLabel,
  quantityLabel,
  containerLabel,
  resultsTitle,
  defaultQuantity,
  maxQuantity,
  presets,
  containers,
  button,
  note,
}: ContainerPlannerProps) {
  const uid = useId().replace(/:/g, '')
  const [presetIndex, setPresetIndex] = useState(0)
  const [containerIndex, setContainerIndex] = useState(0)
  const maxSlider = Math.max(100, Math.round(maxQuantity || 12000), Math.round(defaultQuantity || 0))
  const [quantity, setQuantity] = useState(() => {
    const initial = Math.round(defaultQuantity || 1000)
    return Math.min(Math.max(initial, 100), Math.max(100, Math.round(maxQuantity || 12000)))
  })

  if (!presets.length || !containers.length) return null

  const preset = presets[Math.min(presetIndex, presets.length - 1)]
  const container = containers[Math.min(containerIndex, containers.length - 1)]
  const qty = Math.min(Math.max(quantity, 100), maxSlider)

  const packing = bestPacking(container, preset)
  const volumeCap = packing.count
  const weightCap =
    preset.weight > 0 ? Math.floor((container.payload || 0) / preset.weight) : volumeCap
  const perContainer = Math.min(volumeCap, weightCap)
  const weightLimited = weightCap < volumeCap
  const containersNeeded = perContainer > 0 ? Math.ceil(qty / perContainer) : 0
  const fullContainers = perContainer > 0 ? Math.floor(qty / perContainer) : 0
  const remainder = perContainer > 0 ? qty % perContainer : 0

  const cartonCbm = (preset.length * preset.width * preset.height) / 1_000_000
  const containerCbm = (container.length * container.width * container.height) / 1_000_000
  const totalCbm = qty * cartonCbm
  const totalWeight = qty * preset.weight
  const utilization =
    containersNeeded > 0 && containerCbm > 0
      ? (totalCbm / (containersNeeded * containerCbm)) * 100
      : 0

  const zh = locale === 'zh'
  const t = {
    cartonsPerContainer: zh ? '每柜可装' : 'Cartons per container',
    spaceUsed: zh ? '容积利用率' : 'Space used',
    totalVolume: zh ? '货物总体积' : 'Total volume',
    totalWeight: zh ? '货物总重量' : 'Total weight',
    containersNeeded: zh ? '个集装箱' : containersNeeded === 1 ? 'container needed' : 'containers needed',
    full: zh ? '整柜' : 'full',
    partial: zh ? '部分装载' : 'partial',
    cartons: zh ? '箱' : 'cartons',
    volumeLimited: zh ? '受体积限制' : 'Volume-limited',
    weightLimited: zh ? '受重量限制' : 'Weight-limited',
    weightNote: zh
      ? `按 40 尺柜等柜型限重 ${formatInt(container.payload)} kg 计算，单柜最多 ${formatInt(weightCap)} 箱。`
      : `Capped by the ${formatInt(container.payload)} kg payload limit at ${formatInt(weightCap)} cartons.`,
    noFit: zh
      ? '当前纸箱无法装入该柜型，请调整纸箱规格或柜型。'
      : 'This carton does not fit this container — try another preset or container.',
    perContainer: zh ? `每 ${container.name}` : `per ${container.name}`,
    kgPerCarton: zh ? '千克/箱' : 'kg / carton',
    cbm: 'm³',
    ton: zh ? '吨' : 't',
  }

  // Side-view cross-section of the active container using the best orientation.
  const cols = Math.max(1, Math.floor(container.length / packing.l))
  const rows = Math.max(1, Math.floor(container.height / packing.h))
  const cells = cols * rows
  const detailed = cells <= 480
  const gap = Math.min(1.3, Math.min(packing.l, packing.h) * 0.055)
  const radius = Math.min(packing.l, packing.h) * 0.07
  const shellRadius = Math.min(container.length, container.height) * 0.035
  const cellsSvg: ReactNode[] = []

  if (detailed) {
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const x = c * packing.l + gap
        const y = container.height - (r + 1) * packing.h + gap
        cellsSvg.push(
          <rect
            key={`${r}-${c}`}
            x={x}
            y={y}
            width={Math.max(0.4, packing.l - gap * 2)}
            height={Math.max(0.4, packing.h - gap * 2)}
            rx={radius}
            fill={r === rows - 1 ? '#2dd4bf' : '#14b8a6'}
            opacity={0.74 + ((r + c) % 2) * 0.16}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={0.45}
          />,
        )
      }
    }
  } else {
    for (let r = 0; r < Math.min(rows, 60); r += 1) {
      cellsSvg.push(
        <rect
          key={r}
          x={gap}
          y={container.height - (r + 1) * packing.h + gap}
          width={Math.max(1, cols * packing.l - gap * 2)}
          height={Math.max(0.5, packing.h - gap * 2)}
          rx={radius}
          fill={r === rows - 1 ? '#2dd4bf' : '#14b8a6'}
          opacity={0.72 + (r % 2) * 0.18}
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={0.45}
        />,
      )
    }
  }

  const mixText =
    containersNeeded === 0
      ? t.noFit
      : remainder === 0
        ? `${formatInt(fullContainers)} × ${container.name} ${t.full}`
        : fullContainers === 0
          ? `1 ${t.partial} (${formatInt(remainder)} ${t.cartons})`
          : `${formatInt(fullContainers)} × ${container.name} ${t.full} + 1 ${t.partial} (${formatInt(remainder)} ${t.cartons})`

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div
        className="pointer-events-none absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* Controls + visual */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_40px_90px_-60px_rgba(11,26,46,0.5)] sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              {presetLabel}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {presets.map((item, index) => {
                const active = index === Math.min(presetIndex, presets.length - 1)
                return (
                  <button
                    key={item.id || index}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPresetIndex(index)}
                    className={cn(
                      'rounded-2xl border p-3.5 text-left transition-all duration-200',
                      active
                        ? 'border-teal bg-teal/[0.06] shadow-[0_18px_38px_-28px_rgba(13,148,136,0.85)]'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                    )}
                  >
                    <span className="block text-sm font-bold leading-snug text-navy">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-[11px] font-semibold text-slate-500">
                      {item.length} × {item.width} × {item.height} cm
                    </span>
                    <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.weight} {t.kgPerCarton}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Quantity */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {quantityLabel}
                  </p>
                  <p
                    data-testid="planner-quantity"
                    className="mt-1 text-3xl font-black tracking-tight text-navy"
                  >
                    {formatInt(qty)}
                    <span className="ml-1.5 text-sm font-bold text-slate-400">
                      {t.cartons}
                    </span>
                  </p>
                </div>
                <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-navy ring-1 ring-slate-200">
                  {preset.name}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={maxSlider}
                step={100}
                value={qty}
                onChange={(event) => setQuantity(Number(event.target.value))}
                aria-label={quantityLabel}
                className="mt-4 h-2 w-full cursor-pointer accent-teal"
              />
              <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-slate-400">
                <span>100</span>
                <span>{formatInt(maxSlider)}</span>
              </div>
            </div>

            {/* Container tabs */}
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
              {containerLabel}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {containers.map((item, index) => {
                const active = index === Math.min(containerIndex, containers.length - 1)
                return (
                  <button
                    key={item.id || index}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setContainerIndex(index)}
                    className={cn(
                      'rounded-xl border px-3 py-3 text-center transition-all duration-200',
                      active
                        ? 'border-navy bg-navy text-white shadow-[0_18px_38px_-24px_rgba(11,26,46,0.9)]'
                        : 'border-slate-200 bg-white text-navy hover:border-slate-300',
                    )}
                  >
                    <span className="block text-base font-black leading-none">{item.name}</span>
                    <span
                      className={cn(
                        'mt-1 block text-[10px] font-semibold',
                        active ? 'text-teal' : 'text-slate-400',
                      )}
                    >
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Loading cross-section */}
            <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-extrabold text-navy">
                    {container.name}
                    {container.label && (
                      <span className="font-semibold text-slate-500"> · {container.label}</span>
                    )}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-400">
                    {container.length} × {container.width} × {container.height} cm ·{' '}
                    {formatInt(container.payload)} kg
                  </p>
                </div>
                <span
                  className={cn(
                    'rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wider',
                    weightLimited ? 'bg-amber-100 text-amber-700' : 'bg-teal/10 text-teal',
                  )}
                >
                  {weightLimited ? t.weightLimited : t.volumeLimited}
                </span>
              </div>

              <div className="overflow-hidden rounded-xl bg-navy shadow-inner">
                <svg
                  viewBox={`-10 -10 ${container.length + 20} ${container.height + 20}`}
                  className="block h-auto w-full"
                  role="img"
                  aria-label={`${container.name} loading cross-section: ${formatInt(perContainer)} cartons per container`}
                >
                  <defs>
                    <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#102338" />
                      <stop offset="100%" stopColor="#0b1a2e" />
                    </linearGradient>
                    <pattern
                      id={`${uid}-rib`}
                      width="16"
                      height="16"
                      patternUnits="userSpaceOnUse"
                    >
                      <rect x="7" width="2" height="16" fill="rgba(255,255,255,0.035)" />
                    </pattern>
                  </defs>
                  <rect
                    x={0}
                    y={0}
                    width={container.length}
                    height={container.height}
                    rx={shellRadius}
                    fill={`url(#${uid}-bg)`}
                  />
                  <rect
                    x={0}
                    y={0}
                    width={container.length}
                    height={container.height}
                    rx={shellRadius}
                    fill={`url(#${uid}-rib)`}
                  />
                  {cellsSvg}
                </svg>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-[3px] bg-teal" />
                  {preset.name} · {preset.length} × {preset.width} × {preset.height} cm
                </span>
                <span className="inline-flex items-center gap-1.5 text-navy">
                  <Package className="h-3.5 w-3.5 text-teal" />
                  {formatInt(perContainer)} {zh ? '箱/柜' : 'cartons/container'}
                </span>
              </div>
              {weightLimited && (
                <p className="mt-2 text-[11px] leading-relaxed text-amber-700">{t.weightNote}</p>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-[0_50px_100px_-60px_rgba(11,26,46,0.9)] sm:p-8 lg:sticky lg:top-28">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-teal/25 blur-[90px]"
              aria-hidden
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal">
                  {resultsTitle}
                </p>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white ring-1 ring-inset ring-white/15">
                  {container.name}
                </span>
              </div>

              <div className="mt-5 flex items-end gap-3">
                <span
                  data-testid="planner-containers"
                  className="text-6xl font-black leading-none text-teal"
                >
                  {containersNeeded}
                </span>
                <span className="pb-1.5 text-sm font-bold leading-tight text-slate-200">
                  {t.containersNeeded}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-slate-400">{mixText}</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {t.cartonsPerContainer}
                  </p>
                  <p
                    data-testid="planner-per-container"
                    className="mt-1 text-2xl font-black text-white"
                  >
                    {formatInt(perContainer)}
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-400">
                    {t.perContainer}
                    {weightLimited ? ` · ${formatInt(weightCap)} ${zh ? '箱（限重）' : 'by weight'}` : ''}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {t.spaceUsed}
                  </p>
                  <p
                    data-testid="planner-utilization"
                    className="mt-1 text-2xl font-black text-white"
                  >
                    {pct(utilization).toFixed(0)}%
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal to-sky-400 transition-[width] duration-500 ease-out"
                      style={{ width: `${pct(utilization)}%` }}
                    />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {t.totalVolume}
                  </p>
                  <p
                    data-testid="planner-cbm"
                    className="mt-1 text-2xl font-black text-white"
                  >
                    {totalCbm.toFixed(1)}{' '}
                    <span className="text-sm font-bold text-slate-400">{t.cbm}</span>
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    {t.totalWeight}
                  </p>
                  <p className="mt-1 text-2xl font-black text-white">
                    {(totalWeight / 1000).toFixed(2)}{' '}
                    <span className="text-sm font-bold text-slate-400">{t.ton}</span>
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-slate-400">{note}</p>

              {button && (
                <Button asChild size="lg" className="mt-6 w-full rounded-full">
                  <Link href={button.href}>
                    {button.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
