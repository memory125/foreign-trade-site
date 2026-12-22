'use client'

import { useId, useState } from 'react'
import { Globe2, Quote } from 'lucide-react'

import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface TradeMarketRegion {
  id?: string
  name: string
  share: number
  transitDays: string
  ports: string
  products: string
  docs: string
  quote: string
  author: string
  role: string
  x: number
  y: number
}

export interface TradeMarketsProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  hubName: string
  hubLabel: string
  marketsLabel: string
  shareLabel: string
  transitLabel: string
  daysUnit: string
  portsLabel: string
  productsLabel: string
  docsLabel: string
  regions: TradeMarketRegion[]
}

const MAP_W = 400
const MAP_H = 220
const ORIGIN = { x: 52, y: 182 }

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function mapDestination(x: number, y: number) {
  return {
    x: 40 + (clamp(x, 0, 100) / 100) * 320,
    y: 18 + (clamp(y, 0, 100) / 100) * 170,
  }
}

function arcPath(destX: number, destY: number) {
  const cx = (ORIGIN.x + destX) / 2
  const cy = Math.min(ORIGIN.y, destY) - (30 + Math.abs(destX - ORIGIN.x) * 0.08)
  return `M ${ORIGIN.x} ${ORIGIN.y} Q ${cx} ${cy} ${destX} ${destY}`
}

function splitDocs(value: string) {
  return value
    .split(/[,，、]/)
    .map((item) => item.trim())
    .filter(Boolean)
}

export function TradeMarkets({
  eyebrow,
  heading,
  subheading,
  hubName,
  hubLabel,
  marketsLabel,
  shareLabel,
  transitLabel,
  daysUnit,
  portsLabel,
  productsLabel,
  docsLabel,
  regions,
}: TradeMarketsProps) {
  const uid = useId().replace(/:/g, '')
  const [active, setActive] = useState(0)

  if (!regions.length) return null

  const activeIndex = Math.min(active, regions.length - 1)
  const region = regions[activeIndex]
  const destinations = regions.map((item) => mapDestination(item.x, item.y))
  const activeDest = destinations[activeIndex]
  const activeArc = arcPath(activeDest.x, activeDest.y)
  const docs = splitDocs(region.docs)

  return (
    <section className="section-pad relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-[130px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-sky-500/10 blur-[130px]"
        aria-hidden
      />

      <div className="container-shell relative">
        <SectionHeading
          label={eyebrow}
          title={heading}
          description={subheading}
          light
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Region list */}
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6">
            <div className="flex items-center justify-between gap-3 px-1">
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-teal">
                <Globe2 className="h-4 w-4" />
                {marketsLabel}
              </p>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {shareLabel}
              </span>
            </div>

            <div className="mt-4 space-y-2">
              {regions.map((item, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={item.id || index}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(index)}
                    className={cn(
                      'group w-full rounded-2xl border px-4 py-3.5 text-left transition-all duration-300',
                      isActive
                        ? 'border-teal/50 bg-teal/10 shadow-[0_24px_50px_-32px_rgba(20,184,166,0.85)]'
                        : 'border-transparent hover:border-white/10 hover:bg-white/[0.04]',
                    )}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            'h-2 w-2 rounded-full transition-colors duration-300',
                            isActive ? 'bg-teal' : 'bg-slate-600',
                          )}
                        />
                        <span
                          className={cn(
                            'text-sm font-bold transition-colors sm:text-base',
                            isActive ? 'text-white' : 'text-slate-300 group-hover:text-white',
                          )}
                        >
                          {item.name}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'text-sm font-black tabular-nums',
                          isActive ? 'text-teal' : 'text-slate-400',
                        )}
                      >
                        {item.share}%
                      </span>
                    </span>
                    <span className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-white/10">
                      <span
                        className={cn(
                          'block h-full rounded-full transition-all duration-500 ease-out',
                          isActive
                            ? 'bg-gradient-to-r from-teal to-sky-400'
                            : 'bg-slate-500/70',
                        )}
                        style={{ width: `${clamp(item.share, 0, 100)}%` }}
                      />
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Route map + detail */}
          <div>
            <div
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-2 shadow-[0_40px_90px_-60px_rgba(0,0,0,0.9)] sm:p-4"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px), radial-gradient(ellipse at 20% 85%, rgba(20,184,166,0.16), transparent 55%)',
                backgroundSize: '18px 18px, 100% 100%',
              }}
            >
              <svg
                viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                className="block h-auto w-full"
                role="img"
                aria-label={`${hubName} export routes — ${region.name}`}
              >
                <defs>
                  <linearGradient id={`${uid}-route`} x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#14b8a6" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                  <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <ellipse cx={activeDest.x} cy={activeDest.y} rx="46" ry="34" fill={`url(#${uid}-glow)`} />

                {/* Faint routes to every market */}
                {destinations.map((dest, index) =>
                  index === activeIndex ? null : (
                    <path
                      key={`faint-${regions[index].id || index}`}
                      d={arcPath(dest.x, dest.y)}
                      fill="none"
                      stroke="rgba(148,163,184,0.3)"
                      strokeWidth={1}
                      strokeDasharray="3 4"
                    />
                  ),
                )}

                {/* Active route */}
                <path
                  key={`arc-${activeIndex}`}
                  d={activeArc}
                  fill="none"
                  stroke={`url(#${uid}-route)`}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  pathLength={1}
                  className="animate-route-draw"
                />
                <circle key={`dot-${activeIndex}`} r="3.1" fill="#99f6e4">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path={activeArc} />
                </circle>

                {/* Inactive destinations */}
                {destinations.map((dest, index) => {
                  if (index === activeIndex) return null
                  const item = regions[index]
                  return (
                    <g key={`dest-${item.id || index}`}>
                      <circle cx={dest.x} cy={dest.y} r="3.6" fill="#1e3a52" stroke="#64748b" strokeWidth="1.4" />
                      <text
                        x={dest.x}
                        y={dest.y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={700}
                        fill="#94a3b8"
                        stroke="#0b1a2e"
                        strokeWidth="2.5"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {item.name}
                      </text>
                    </g>
                  )
                })}

                {/* Origin hub */}
                <circle cx={ORIGIN.x} cy={ORIGIN.y} r="9" fill="none" stroke="rgba(20,184,166,0.45)" strokeWidth="1.2">
                  <animate attributeName="r" values="8;20;8" dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.7;0;0.7" dur="3.2s" repeatCount="indefinite" />
                </circle>
                <circle cx={ORIGIN.x} cy={ORIGIN.y} r="8" fill="rgba(20,184,166,0.18)" />
                <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4.6" fill="#0b1a2e" stroke="#14b8a6" strokeWidth="2.4" />
                <circle cx={ORIGIN.x} cy={ORIGIN.y} r="1.7" fill="#5eead4" />
                <text
                  x={ORIGIN.x}
                  y={ORIGIN.y + 20}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight={800}
                  letterSpacing="1.2"
                  fill="#94a3b8"
                >
                  {hubLabel.toUpperCase()}
                </text>
                <text
                  x={ORIGIN.x}
                  y={ORIGIN.y + 32}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight={800}
                  fill="#ffffff"
                >
                  {hubName}
                </text>

                {/* Active destination */}
                <g key={`active-${activeIndex}`}>
                  <circle cx={activeDest.x} cy={activeDest.y} r="6" fill="#14b8a6" opacity="0.45">
                    <animate attributeName="r" values="6;17;6" dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0;0.5" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={activeDest.x} cy={activeDest.y} r="5" fill="#14b8a6" stroke="#0b1a2e" strokeWidth="2" />
                  <circle cx={activeDest.x} cy={activeDest.y} r="1.8" fill="#ffffff" />
                  <text
                    x={activeDest.x}
                    y={activeDest.y - 13}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight={800}
                    fill="#ffffff"
                    stroke="#0b1a2e"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                    strokeLinejoin="round"
                  >
                    {region.name}
                  </text>
                </g>
              </svg>
            </div>

            {/* Market detail */}
            <div
              key={activeIndex}
              data-testid="market-detail"
              className="reveal-up mt-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    {shareLabel}
                  </p>
                  <p className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-4xl font-black leading-none text-teal">
                      {region.share}%
                    </span>
                    <span className="text-sm font-bold text-slate-300">{region.name}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                    {transitLabel}
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold leading-none text-white">
                    {region.transitDays || '—'}{' '}
                    <span className="text-sm font-bold text-slate-400">{daysUnit}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                    {portsLabel}
                  </p>
                  <p className="mt-1.5 text-sm font-bold leading-relaxed text-white">
                    {region.ports || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                    {productsLabel}
                  </p>
                  <p className="mt-1.5 text-sm font-bold leading-relaxed text-white">
                    {region.products || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                    {docsLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {docs.length > 0 ? (
                      docs.map((doc) => (
                        <span
                          key={doc}
                          className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-bold text-slate-200"
                        >
                          {doc}
                        </span>
                      ))
                    ) : (
                      <span className="text-sm font-bold text-white">—</span>
                    )}
                  </div>
                </div>
              </div>

              {region.quote && (
                <figure className="mt-7 border-t border-white/10 pt-6">
                  <Quote className="h-5 w-5 text-teal/70" />
                  <blockquote className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    “{region.quote}”
                  </blockquote>
                  {(region.author || region.role) && (
                    <figcaption className="mt-3 text-xs font-bold text-slate-400">
                      {region.author && <span className="text-white">{region.author}</span>}
                      {region.role ? `${region.author ? ' · ' : ''}${region.role}` : ''}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
