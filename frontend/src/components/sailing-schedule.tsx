'use client'

import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight, Check, Ship } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface SailingEntry {
  id?: string
  week: string
  weekZh?: string
  vessel: string
  voyage: string
  etd: string
  eta: string
  cutoff: string
  transitDays: string
  status: string
  note: string
}

export interface SailingRoute {
  id?: string
  code: string
  origin: string
  destination: string
  sailings: SailingEntry[]
}

export interface SailingScheduleProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  laneLabel: string
  weekLabel: string
  vesselLabel: string
  departureLabel: string
  arrivalLabel: string
  cutoffLabel: string
  transitLabel: string
  openLabel: string
  limitedLabel: string
  waitlistLabel: string
  selectedLabel: string
  routes: SailingRoute[]
  button?: { label: string; href: string }
  note: string
}

function sailingKey(sailing: SailingEntry, index: number) {
  return `${sailing.id || ''}|${sailing.vessel}|${sailing.voyage}|${sailing.week}|${sailing.etd}|${index}`
}

function appendParams(base: string, params: Record<string, string>) {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value) search.set(key, value)
  })
  const query = search.toString()
  if (!query) return base
  return `${base}${base.includes('?') ? '&' : '?'}${query}`
}

export function SailingSchedule({
  locale,
  eyebrow,
  heading,
  subheading,
  laneLabel,
  weekLabel,
  vesselLabel,
  departureLabel,
  arrivalLabel,
  cutoffLabel,
  transitLabel,
  openLabel,
  limitedLabel,
  waitlistLabel,
  selectedLabel,
  routes,
  button,
  note,
}: SailingScheduleProps) {
  const [routeIndex, setRouteIndex] = useState(0)
  const [weekKey, setWeekKey] = useState('')
  const [selectedKey, setSelectedKey] = useState('')
  const routeRefs = useRef<Array<HTMLButtonElement | null>>([])
  const uid = useId().replace(/:/g, '')

  const zh = locale === 'zh'
  const count = routes.length
  const safeRouteIndex = count > 0 ? Math.min(routeIndex, count - 1) : 0
  const activeRoute = routes[safeRouteIndex]
  const sailings = activeRoute?.sailings || []

  const weeks: Array<{ key: string; label: string }> = []
  sailings.forEach((sailing) => {
    const key = String(sailing.week || '').trim()
    if (!key || weeks.some((item) => item.key === key)) return
    weeks.push({ key, label: zh && sailing.weekZh ? sailing.weekZh : key })
  })

  const activeWeek = weeks.some((item) => item.key === weekKey) ? weekKey : weeks[0]?.key || ''
  const visible = activeWeek ? sailings.filter((sailing) => String(sailing.week || '').trim() === activeWeek) : sailings
  const selectedIndex = visible.findIndex((sailing, index) => sailingKey(sailing, index) === selectedKey)
  const activeSelectedIndex = selectedIndex >= 0 ? selectedIndex : 0
  const selected = visible[activeSelectedIndex] || null

  const changeRoute = (index: number) => {
    setRouteIndex(index)
    setWeekKey('')
    setSelectedKey('')
  }

  const changeWeek = (key: string) => {
    setWeekKey(key)
    setSelectedKey('')
  }

  const handleRouteKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (count < 2) return
      let next = index
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = count - 1
      else return
      event.preventDefault()
      changeRoute(next)
      routeRefs.current[next]?.focus()
    },
    [count],
  )

  if (!activeRoute) return null

  const statusMeta = (status: string) => {
    if (status === 'open') {
      return { label: openLabel, badge: 'border-emerald-200 bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' }
    }
    if (status === 'limited') {
      return { label: limitedLabel, badge: 'border-amber-200 bg-amber-50 text-amber-700', dot: 'bg-amber-500' }
    }
    return { label: waitlistLabel, badge: 'border-rose-200 bg-rose-50 text-rose-700', dot: 'bg-rose-500' }
  }

  const selectedWeekLabel = selected
    ? weeks.find((item) => item.key === String(selected.week || '').trim())?.label || selected.week
    : ''
  const routeCode = activeRoute.code || `${activeRoute.origin} - ${activeRoute.destination}`
  const ctaHref = selected
    ? appendParams(button?.href || '/contact', {
        route: routeCode,
        sailing: [selected.vessel, selected.voyage].filter(Boolean).join(' '),
        etd: selected.etd,
        eta: selected.eta,
        week: selected.week,
      })
    : ''

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-16 h-[24rem] w-[24rem] rounded-full bg-sky-400/10 blur-[130px]"
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">{laneLabel}</p>
          <div
            role="tablist"
            aria-label={laneLabel}
            className="mt-2.5 flex flex-wrap gap-2"
          >
            {routes.map((route, index) => {
              const selectedRoute = index === safeRouteIndex
              return (
                <button
                  key={route.id || `${route.origin}-${route.destination}-${index}`}
                  ref={(element) => {
                    routeRefs.current[index] = element
                  }}
                  type="button"
                  role="tab"
                  id={`sailing-lane-${uid}-${index}`}
                  aria-selected={selectedRoute}
                  aria-controls={`sailing-board-${uid}`}
                  tabIndex={selectedRoute ? 0 : -1}
                  onClick={() => changeRoute(index)}
                  onKeyDown={(event) => handleRouteKeyDown(event, index)}
                  className={cn(
                    'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 focus-visible:ring-offset-2',
                    selectedRoute
                      ? 'border-transparent bg-navy text-white shadow-lg shadow-navy/15'
                      : 'border-slate-200 bg-white text-navy hover:border-teal/50 hover:bg-teal/[0.03]',
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
                      selectedRoute ? 'bg-white/10 text-mint' : 'bg-teal/10 text-teal',
                    )}
                  >
                    <Ship className="h-3.5 w-3.5" />
                  </span>
                  <span className="break-words text-left">
                    {route.origin}
                    <span className={cn('mx-1.5', selectedRoute ? 'text-slate-400' : 'text-slate-300')}>→</span>
                    {route.destination}
                  </span>
                </button>
              )
            })}
          </div>

          {weeks.length > 0 && (
            <>
              <div className="my-4 h-px bg-slate-200/80" />
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">{weekLabel}</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {weeks.map((item) => {
                  const selectedWeek = item.key === activeWeek
                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={selectedWeek}
                      onClick={() => changeWeek(item.key)}
                      className={cn(
                        'inline-flex min-h-10 items-center justify-center rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 focus-visible:ring-offset-2',
                        selectedWeek
                          ? 'border-transparent bg-teal text-white shadow-md shadow-teal/20'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-teal/50 hover:text-navy',
                      )}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>

        <div
          id={`sailing-board-${uid}`}
          role="tabpanel"
          aria-labelledby={`sailing-lane-${uid}-${safeRouteIndex}`}
          className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy/5"
        >
          <div className="hidden grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.7fr)_minmax(0,1.2fr)] gap-3 bg-slate-50/80 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 lg:grid">
            <span>{vesselLabel}</span>
            <span>{departureLabel}</span>
            <span>{arrivalLabel}</span>
            <span>{cutoffLabel}</span>
            <span>{transitLabel}</span>
            <span className="sr-only">{openLabel}</span>
          </div>

          <div key={`${safeRouteIndex}-${activeWeek}`} className="block-stage-in divide-y divide-slate-100">
            {visible.length === 0 && (
              <p className="px-6 py-10 text-center text-sm text-slate-500">
                {zh ? '本周暂无可预订船期，请切换其他开航周。' : 'No sailings available for this departure week.'}
              </p>
            )}
            {visible.map((sailing, index) => {
              const isSelected = index === activeSelectedIndex
              const status = statusMeta(sailing.status)
              return (
                <button
                  key={sailingKey(sailing, index)}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedKey(sailingKey(sailing, index))}
                  className={cn(
                    'group relative block w-full text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal/60',
                    isSelected ? 'bg-teal/[0.055]' : 'hover:bg-slate-50',
                  )}
                >
                  {isSelected && (
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sky-500 to-teal-600"
                    />
                  )}
                  <div className="relative grid grid-cols-1 gap-3 px-4 py-4 sm:px-6 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.7fr)_minmax(0,1.2fr)] lg:items-center lg:gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className={cn(
                          'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                          isSelected ? 'bg-teal/10 text-teal' : 'bg-navy/5 text-navy',
                        )}
                      >
                        <Ship className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold text-navy">
                          <span className="break-words">{sailing.vessel}</span>
                          {sailing.voyage && (
                            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-600">
                              {sailing.voyage}
                            </span>
                          )}
                        </p>
                        {sailing.note && (
                          <p className="mt-1 break-words text-xs leading-snug text-slate-500">{sailing.note}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-4 lg:contents">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                          {departureLabel}
                        </p>
                        <p className="break-words text-sm font-bold leading-snug text-navy">{sailing.etd || '—'}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                          {arrivalLabel}
                        </p>
                        <p className="break-words text-sm font-bold leading-snug text-navy">{sailing.eta || '—'}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                          {cutoffLabel}
                        </p>
                        <p className="break-words text-sm font-semibold leading-snug text-slate-600">
                          {sailing.cutoff || '—'}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                          {transitLabel}
                        </p>
                        <p className="break-words text-sm font-semibold leading-snug text-slate-600">
                          {sailing.transitDays || '—'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 lg:justify-start">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold leading-tight',
                          status.badge,
                        )}
                      >
                        <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', status.dot)} />
                        <span className="break-words">{status.label}</span>
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          'ml-auto inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                          isSelected ? 'border-teal bg-teal text-white' : 'border-slate-200 text-transparent',
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
              <Check className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">{selectedLabel}</p>
              {selected ? (
                <p className="mt-1 break-words text-sm font-bold leading-snug text-navy sm:text-base">
                  {selected.vessel}
                  {selected.voyage ? ` ${selected.voyage}` : ''}
                  <span className="mx-1.5 text-slate-300">·</span>
                  {selectedWeekLabel && <span className="text-teal">{selectedWeekLabel} </span>}
                  {selected.etd} → {selected.eta}
                </p>
              ) : (
                <p className="mt-1 text-sm font-semibold text-slate-500">—</p>
              )}
            </div>
          </div>
          {button &&
            (selected ? (
              <Button asChild size="lg" className="h-12 w-full shrink-0 rounded-xl px-6 lg:w-auto">
                <Link href={ctaHref}>
                  {button.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" disabled className="h-12 w-full shrink-0 rounded-xl px-6 lg:w-auto">
                {button.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ))}
        </div>

        {note && <p className="mt-4 break-words text-xs leading-relaxed text-slate-500 sm:text-sm">{note}</p>}
      </div>
    </section>
  )
}
