'use client'

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight, Check, ShieldCheck, Truck, Zap } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface TabbedHeroHighlight {
  id?: string
  text: string
  icon: string
}

export interface TabbedHeroTab {
  id?: string
  label: string
  kicker: string
  title: string
  description: string
  image: string
  statValue: string
  statLabel: string
  stat2Value: string
  stat2Label: string
  linkLabel: string
  linkHref: string
}

export interface TabbedHeroProps {
  locale: 'en' | 'zh'
  eyebrow: string
  autoRotate: boolean
  interval: number
  highlights: TabbedHeroHighlight[]
  tabs: TabbedHeroTab[]
  secondaryLabel?: string
  secondaryHref?: string
}

const HIGHLIGHT_ICONS: Record<string, typeof Check> = {
  check: Check,
  shield: ShieldCheck,
  truck: Truck,
  bolt: Zap,
}

function clampHref(href: string) {
  const value = String(href || '').trim()
  return value || '/contact'
}

export function TabbedHero({
  locale,
  eyebrow,
  autoRotate,
  interval,
  highlights,
  tabs,
  secondaryLabel,
  secondaryHref,
}: TabbedHeroProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const uid = useId().replace(/:/g, '')

  const count = tabs.length
  const safeActive = count > 0 ? Math.min(active, count - 1) : 0
  const activeTab = tabs[safeActive]

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducedMotion(query.matches)
    sync()
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', sync)
      return () => query.removeEventListener('change', sync)
    }
    query.addListener(sync)
    return () => query.removeListener(sync)
  }, [])

  useEffect(() => {
    if (!autoRotate || reducedMotion || paused || count < 2) return
    const seconds = Math.min(20, Math.max(3, Number(interval) || 6))
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count)
    }, seconds * 1000)
    return () => window.clearInterval(timer)
  }, [autoRotate, interval, paused, reducedMotion, count])

  const handleTabKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (count < 2) return
      let next = index
      if (event.key === 'ArrowRight') next = (index + 1) % count
      else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = count - 1
      else return
      event.preventDefault()
      setActive(next)
      tabRefs.current[next]?.focus()
    },
    [count],
  )

  if (!activeTab) return null

  const zh = locale === 'zh'
  const secondary = String(secondaryLabel || '').trim()
  const secondaryLink = String(secondaryHref || '').trim()

  return (
    <section className="relative overflow-hidden bg-[#0b1a2e] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-20 h-[26rem] w-[26rem] rounded-full bg-teal-400/25 blur-[130px]"
      />
      <div className="container-shell section-pad relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            {eyebrow && (
              <div className="flex items-center gap-2">
                <span className="h-px w-7 bg-mint" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-mint">{eyebrow}</span>
              </div>
            )}

            <div
              role="tablist"
              aria-label={zh ? '产品主题切换' : 'Product themes'}
              className="mt-6 flex flex-wrap gap-2"
            >
              {tabs.map((tab, index) => {
                const selected = index === safeActive
                return (
                  <button
                    key={tab.id || `${tab.label}-${index}`}
                    ref={(element) => {
                      tabRefs.current[index] = element
                    }}
                    type="button"
                    role="tab"
                    id={`tabbed-hero-tab-${uid}-${index}`}
                    aria-selected={selected}
                    aria-controls={`tabbed-hero-panel-${uid}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={cn(
                      'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1a2e]',
                      selected
                        ? 'border-transparent bg-teal text-white shadow-lg shadow-teal/25'
                        : 'border-white/15 bg-white/[0.06] text-slate-300 hover:border-white/30 hover:text-white',
                    )}
                  >
                    {selected && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-mint" />}
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div
              key={safeActive}
              id={`tabbed-hero-panel-${uid}`}
              role="tabpanel"
              aria-labelledby={`tabbed-hero-tab-${uid}-${safeActive}`}
              className="block-stage-in mt-7"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              {activeTab.kicker && (
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint">{activeTab.kicker}</p>
              )}
              <h2 className="mt-3 break-words text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl xl:text-[3.2rem]">
                {activeTab.title}
              </h2>
              {activeTab.description && (
                <p className="mt-5 max-w-xl break-words text-base leading-relaxed text-slate-300 sm:text-lg">
                  {activeTab.description}
                </p>
              )}

              {highlights.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {highlights.map((item, index) => {
                    const Icon = HIGHLIGHT_ICONS[item.icon] || Check
                    return (
                      <li
                        key={item.id || `${item.text}-${index}`}
                        className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-200"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-mint" />
                        <span className="break-words">{item.text}</span>
                      </li>
                    )
                  })}
                </ul>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {activeTab.linkLabel && (
                  <Button asChild size="lg" className="h-12 w-full rounded-xl px-6 sm:w-auto">
                    <Link href={clampHref(activeTab.linkHref)}>
                      {activeTab.linkLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                {secondary && secondaryLink && (
                  <Button
                    asChild
                    variant="ghost"
                    size="lg"
                    className="h-12 w-full rounded-xl border border-white/20 px-6 text-white hover:bg-white/10 hover:text-white sm:w-auto"
                  >
                    <Link href={secondaryLink}>{secondary}</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="relative min-w-0">
            <div key={safeActive} className="hero-stage-in relative mx-auto w-full max-w-[34rem]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl shadow-black/40 sm:aspect-[5/4]">
                {activeTab.image ? (
                  <img
                    src={activeTab.image}
                    alt={activeTab.title}
                    className="h-full w-full object-cover"
                    loading={safeActive === 0 ? 'eager' : 'lazy'}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-sky-500 via-teal-500 to-teal-700" />
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1a2e] via-[#0b1a2e]/25 to-transparent"
                />
                <div className="absolute left-4 top-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/20 bg-[#0b1a2e]/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                  <span className="break-words">{activeTab.label}</span>
                </div>
              </div>

              {(activeTab.statValue || activeTab.stat2Value) && (
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-slate-100 bg-white/95 px-4 py-3 text-navy shadow-xl backdrop-blur sm:right-auto sm:max-w-[20rem]">
                  {activeTab.statValue && (
                    <div className="min-w-0">
                      <p className="break-words text-2xl font-black leading-none tabular-nums text-navy">
                        {activeTab.statValue}
                      </p>
                      {activeTab.statLabel && (
                        <p className="mt-1 break-words text-[11px] font-bold uppercase leading-tight tracking-wide text-slate-500">
                          {activeTab.statLabel}
                        </p>
                      )}
                    </div>
                  )}
                  {activeTab.stat2Value && (
                    <div className="min-w-0 border-l border-slate-200 pl-5">
                      <p className="break-words text-2xl font-black leading-none tabular-nums text-navy">
                        {activeTab.stat2Value}
                      </p>
                      {activeTab.stat2Label && (
                        <p className="mt-1 break-words text-[11px] font-bold uppercase leading-tight tracking-wide text-slate-500">
                          {activeTab.stat2Label}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {count > 1 && (
              <div className="mt-8 flex items-center justify-center gap-1">
                {tabs.map((tab, index) => {
                  const selected = index === safeActive
                  return (
                    <button
                      key={tab.id || `dot-${index}`}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`${zh ? '切换到' : 'Show'} ${tab.label}`}
                      aria-current={selected ? 'true' : undefined}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/70"
                    >
                      <span
                        className={cn(
                          'block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none',
                          selected ? 'w-7 bg-mint' : 'w-3 bg-white/25 hover:bg-white/45',
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
