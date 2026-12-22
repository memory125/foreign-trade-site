'use client'

import { useId, useState } from 'react'
import { ArrowRight, Gauge } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface RadarAxis {
  id?: string
  label: string
  score: number
  benchmark: number
  note: string
}

export interface RadarMetric {
  id?: string
  value: string
  label: string
}

export interface CapabilityRadarProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  companyLabel: string
  benchmarkLabel: string
  scoreSuffix: string
  capabilitiesLabel: string
  focusLabel: string
  compareLabel: string
  axes: RadarAxis[]
  metrics: RadarMetric[]
  button?: { label: string; href: string }
  note: string
}

const CX = 260
const CY = 210
const RADIUS = 132
const LEVELS = [0.25, 0.5, 0.75, 1]

function clampScore(value: number) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return 0
  return Math.min(100, Math.max(0, numeric))
}

function wrapLabel(label: string, maxChars: number) {
  const text = String(label || '').trim()
  if (!text) return ['']
  if (text.length <= maxChars) return [text]
  const words = text.split(/\s+/)
  if (words.length > 1) {
    const lines: string[] = []
    let current = ''
    for (const word of words) {
      if (!current) current = word
      else if (`${current} ${word}`.length <= maxChars) current = `${current} ${word}`
      else {
        lines.push(current)
        current = word
      }
    }
    if (current) lines.push(current)
    if (lines.length <= 2) return lines
    const second = lines.slice(1).join(' ')
    return [lines[0], second.length > maxChars ? `${second.slice(0, maxChars - 1)}…` : second]
  }
  const first = text.slice(0, maxChars)
  const rest = text.slice(maxChars)
  return [first, rest.length > maxChars ? `${rest.slice(0, maxChars - 1)}…` : rest]
}

export function CapabilityRadar({
  locale,
  eyebrow,
  heading,
  subheading,
  companyLabel,
  benchmarkLabel,
  scoreSuffix,
  capabilitiesLabel,
  focusLabel,
  compareLabel,
  axes,
  metrics,
  button,
  note,
}: CapabilityRadarProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const uid = useId().replace(/:/g, '')

  if (axes.length < 3) return null

  const count = Math.min(axes.length, 6)
  const items = axes.slice(0, count)
  const active = Math.min(activeIndex, count - 1)
  const activeAxis = items[active]
  const zh = locale === 'zh'
  const maxChars = zh ? 6 : 12

  const angles = items.map((_, index) => -Math.PI / 2 + (index * 2 * Math.PI) / count)
  const point = (index: number, fraction: number) => {
    const angle = angles[index]
    return {
      x: CX + Math.cos(angle) * RADIUS * fraction,
      y: CY + Math.sin(angle) * RADIUS * fraction,
    }
  }
  const polygon = (fractions: number[]) =>
    fractions
      .map((fraction, index) => {
        const p = point(index, fraction)
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
      })
      .join(' ')

  const ownFractions = items.map((axis) => clampScore(axis.score) / 100)
  const benchmarkFractions = items.map((axis) => clampScore(axis.benchmark) / 100)
  const ownPoints = polygon(ownFractions)
  const benchmarkPoints = polygon(benchmarkFractions)

  const activeScore = Math.round(clampScore(activeAxis.score))
  const activeBenchmark = Math.round(clampScore(activeAxis.benchmark))
  const delta = activeScore - activeBenchmark
  const gradientId = `radar-fill-${uid}`

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-28 top-10 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={eyebrow} title={heading} description={subheading} />
          {metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
              {metrics.map((metric, index) => (
                <div
                  key={metric.id || index}
                  className={cn(
                    'min-w-[8.5rem] rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-[0_20px_45px_-38px_rgba(11,26,46,0.6)]',
                    metrics.length % 2 === 1 && index === metrics.length - 1 && 'col-span-2 sm:col-span-1',
                  )}
                >
                  <p className="text-xl font-black leading-none tracking-tight text-navy sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-[11px] font-bold leading-snug text-slate-500">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Radar chart card */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_45px_90px_-70px_rgba(11,26,46,0.55)] sm:p-7">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                {companyLabel}
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-500">
                <span className="h-0.5 w-5 border-t-2 border-dashed border-slate-400" />
                {benchmarkLabel}
              </span>
              <span className="ml-auto hidden items-center gap-1.5 text-[11px] font-semibold text-slate-400 sm:inline-flex">
                <Gauge className="h-3.5 w-3.5 text-teal" />
                {capabilitiesLabel}
              </span>
            </div>

            <svg
              viewBox="0 0 520 420"
              className="mx-auto mt-3 h-auto w-full max-w-[34rem] overflow-visible"
              role="img"
              aria-label={`${heading}: ${companyLabel} ${activeAxis.label} ${activeScore}${scoreSuffix}, ${benchmarkLabel} ${activeBenchmark}${scoreSuffix}`}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.42" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.16" />
                </linearGradient>
              </defs>

              {LEVELS.map((level) => (
                <polygon
                  key={level}
                  points={polygon(items.map(() => level))}
                  fill={level === 1 ? 'rgba(248,250,252,0.7)' : 'none'}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
              ))}

              {angles.map((angle, index) => {
                const outer = point(index, 1)
                const isActive = index === active
                return (
                  <line
                    key={`spoke-${index}`}
                    x1={CX}
                    y1={CY}
                    x2={outer.x}
                    y2={outer.y}
                    stroke={isActive ? '#14b8a6' : '#e2e8f0'}
                    strokeWidth={isActive ? 1.6 : 1}
                    strokeDasharray={isActive ? undefined : '3 4'}
                  />
                )
              })}

              <polygon
                className="radar-shape"
                points={benchmarkPoints}
                fill="#cbd5e1"
                fillOpacity="0.3"
                stroke="#94a3b8"
                strokeWidth="1.6"
                strokeDasharray="5 5"
                strokeLinejoin="round"
              />
              <polygon
                className="radar-shape"
                points={ownPoints}
                fill={`url(#${gradientId})`}
                stroke="#0d9488"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />

              {items.map((axis, index) => {
                const own = point(index, ownFractions[index])
                const bench = point(index, benchmarkFractions[index])
                const isActive = index === active
                const labelPoint = point(index, 1)
                const lx = CX + (labelPoint.x - CX) * ((RADIUS + 26) / RADIUS)
                const ly = CY + (labelPoint.y - CY) * ((RADIUS + 26) / RADIUS)
                const cos = Math.cos(angles[index])
                const anchor = Math.abs(cos) < 0.25 ? 'middle' : cos > 0 ? 'start' : 'end'
                const lines = wrapLabel(axis.label, maxChars)
                const toCenterX = CX - own.x
                const toCenterY = CY - own.y
                const toCenterLen = Math.hypot(toCenterX, toCenterY) || 1
                const scoreShift = Math.min(20, toCenterLen * 0.5)
                const scoreX = own.x + (toCenterX / toCenterLen) * scoreShift
                const scoreY = own.y + (toCenterY / toCenterLen) * scoreShift
                return (
                  <g key={axis.id || `axis-${index}`}>
                    <circle
                      cx={bench.x}
                      cy={bench.y}
                      r="3"
                      fill="#ffffff"
                      stroke="#94a3b8"
                      strokeWidth="1.5"
                    />
                    {isActive && (
                      <circle cx={own.x} cy={own.y} r="10" fill="#14b8a6" fillOpacity="0.16" />
                    )}
                    <circle
                      cx={own.x}
                      cy={own.y}
                      r={isActive ? 5.5 : 4}
                      fill="#ffffff"
                      stroke="#0d9488"
                      strokeWidth={isActive ? 3 : 2}
                    />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor={anchor}
                      fontSize="15.5"
                      fontWeight={isActive ? 800 : 600}
                      fill={isActive ? '#0f172a' : '#64748b'}
                    >
                      {lines.map((line, lineIndex) => (
                        <tspan
                          key={lineIndex}
                          x={lx}
                          dy={
                            lines.length === 1
                              ? '0.35em'
                              : lineIndex === 0
                                ? '-0.25em'
                                : '1.15em'
                          }
                        >
                          {line}
                        </tspan>
                      ))}
                    </text>
                    {isActive && (
                      <text
                        x={scoreX}
                        y={scoreY + 4.5}
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="800"
                        fill="#0d9488"
                      >
                        {activeScore}
                      </text>
                    )}
                  </g>
                )
              })}
              <circle cx={CX} cy={CY} r="3" fill="#0d9488" />
            </svg>
          </div>

          {/* Capability list + focus */}
          <div className="flex min-w-0 flex-col gap-4">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_45px_90px_-75px_rgba(11,26,46,0.5)] sm:p-6">
              <div className="flex items-center justify-between gap-3 px-1">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                  {capabilitiesLabel}
                </p>
                <p className="text-[11px] font-bold text-slate-400">{scoreSuffix}</p>
              </div>
              <div className="mt-3 space-y-1.5">
                {items.map((axis, index) => {
                  const isActive = index === active
                  const score = Math.round(clampScore(axis.score))
                  const benchmark = Math.round(clampScore(axis.benchmark))
                  return (
                    <button
                      key={axis.id || `row-${index}`}
                      type="button"
                      aria-pressed={isActive}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        'block w-full rounded-2xl border px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50',
                        isActive
                          ? 'border-teal/40 bg-teal/[0.06] shadow-[0_20px_45px_-38px_rgba(13,148,136,0.8)]'
                          : 'border-transparent hover:bg-slate-50',
                      )}
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="min-w-0 truncate text-sm font-extrabold text-navy">
                          {axis.label}
                        </span>
                        <span className="flex shrink-0 items-baseline gap-1 tabular-nums">
                          <span className="text-base font-black text-navy">{score}</span>
                          <span className="text-[10px] font-bold text-slate-400">{scoreSuffix}</span>
                        </span>
                      </span>
                      <span className="mt-2 block">
                        <span className="relative block h-1.5 rounded-full bg-slate-100">
                          <span
                            className={cn(
                              'block h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none',
                              isActive
                                ? 'bg-gradient-to-r from-teal-400 to-teal-600'
                                : 'bg-slate-300',
                            )}
                            style={{ width: `${score}%` }}
                          />
                          <span
                            className="absolute top-1/2 h-3 w-0.5 -translate-y-1/2 rounded-full bg-slate-400"
                            style={{ left: `calc(${benchmark}% - 1px)` }}
                            aria-hidden
                          />
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-navy p-5 text-white shadow-2xl shadow-navy/20 sm:p-6">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-teal/25 blur-[80px]"
                aria-hidden
              />
              <div className="relative">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-mint">
                  {focusLabel}
                </p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    {activeAxis.label}
                  </h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black leading-none tabular-nums text-white">
                      {activeScore}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{scoreSuffix}</span>
                    <span
                      className={cn(
                        'ml-1 rounded-full px-2 py-0.5 text-[11px] font-black tabular-nums',
                        delta >= 0
                          ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/25'
                          : 'bg-amber-400/15 text-amber-300 ring-1 ring-inset ring-amber-400/25',
                      )}
                    >
                      {delta >= 0 ? '+' : ''}
                      {delta}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-400">
                  {compareLabel} · {benchmarkLabel}{' '}
                  <span className="font-black text-slate-200 tabular-nums">
                    {activeBenchmark}
                    {scoreSuffix}
                  </span>
                </p>
                {activeAxis.note && (
                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
                    {activeAxis.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {(button || note) && (
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {note ? (
              <p className="max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm">{note}</p>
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
