'use client'

import { useCallback, useState, type KeyboardEvent } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Video } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface FactoryTourHotspot {
  id?: string
  x: number
  y: number
  label: string
  detail: string
  statValue: string
  statLabel: string
}

export interface FactoryTourScene {
  id?: string
  name: string
  caption: string
  image: string
  hotspots: FactoryTourHotspot[]
}

export interface FactoryTourProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  tourLabel: string
  sceneLabel: string
  hotspotHint: string
  detailLabel: string
  scenes: FactoryTourScene[]
  button?: { label: string; href: string }
  note: string
}

function clampPercent(value: number) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return 50
  return Math.min(100, Math.max(0, numeric))
}

function padIndex(value: number) {
  return String(value).padStart(2, '0')
}

export function FactoryTour({
  locale,
  eyebrow,
  heading,
  subheading,
  tourLabel,
  sceneLabel,
  hotspotHint,
  detailLabel,
  scenes,
  button,
  note,
}: FactoryTourProps) {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [hotspotIndex, setHotspotIndex] = useState(0)

  const count = scenes.length
  const safeScene = count > 0 ? Math.min(sceneIndex, count - 1) : 0
  const activeScene = scenes[safeScene]
  const hotspots = activeScene?.hotspots || []
  const safeHotspot = hotspots.length > 0 ? Math.min(hotspotIndex, hotspots.length - 1) : -1
  const activeHotspot = safeHotspot >= 0 ? hotspots[safeHotspot] : null

  const goToScene = useCallback(
    (next: number) => {
      if (count < 1) return
      setSceneIndex(((next % count) + count) % count)
      setHotspotIndex(0)
    },
    [count],
  )

  const handleSceneKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (count < 2) return
      let next = index
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = count - 1
      else return
      event.preventDefault()
      goToScene(next)
    },
    [count, goToScene],
  )

  if (!activeScene) return null

  const zh = locale === 'zh'

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-10 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
      />
      <div className="container-shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={eyebrow} title={heading} description={subheading} />
          <div className="inline-flex w-fit max-w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
              <Video className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="break-words text-sm font-bold text-navy">{tourLabel}</p>
              <p className="break-words text-xs text-slate-500">{hotspotHint}</p>
            </div>
          </div>
        </div>

        <div className="mt-9">
          <div>
            <div className="relative">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-[#0b1a2e] shadow-2xl shadow-navy/15 sm:rounded-[2rem]">
              <div className="relative aspect-[16/11] sm:aspect-[16/9] lg:aspect-[21/9]">
                {activeScene.image ? (
                  <img
                    key={`${safeScene}-image`}
                    src={activeScene.image}
                    alt={activeScene.name}
                    className="block-stage-in h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-sky-700 via-teal-700 to-[#0b1a2e]" />
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061321]/85 via-[#061321]/10 to-[#061321]/25"
                />

                <div className="absolute left-4 top-4 z-10 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/20 bg-[#0b1a2e]/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-mint" />
                  <span className="break-words">
                    {tourLabel} · {padIndex(safeScene + 1)}/{padIndex(count)}
                  </span>
                </div>

                {hotspots.map((hotspot, index) => {
                  const selected = index === safeHotspot
                  const left = clampPercent(hotspot.x)
                  const top = clampPercent(hotspot.y)
                  return (
                    <button
                      key={hotspot.id || `${hotspot.label}-${index}`}
                      type="button"
                      onClick={() => setHotspotIndex(index)}
                      aria-label={`${hotspot.label} (${padIndex(index + 1)})`}
                      aria-pressed={selected}
                      title={hotspot.label}
                      className="group absolute z-10 inline-flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      style={{ left: `${left}%`, top: `${top}%` }}
                    >
                      {selected && (
                        <span
                          aria-hidden
                          className="block-ping-soft absolute inline-flex h-9 w-9 rounded-full bg-mint/40"
                        />
                      )}
                      <span
                        className={cn(
                          'relative inline-flex items-center justify-center rounded-full text-xs font-extrabold shadow-lg ring-4 transition-all duration-200 motion-reduce:transition-none',
                          selected
                            ? 'h-8 w-8 bg-gradient-to-br from-sky-500 to-teal-600 text-white ring-white/60'
                            : 'h-7 w-7 bg-white text-navy ring-white/30 group-hover:scale-110',
                        )}
                      >
                        {index + 1}
                      </span>
                    </button>
                  )
                })}

                {count > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goToScene(safeScene - 1)}
                      aria-label={zh ? '上一站' : 'Previous stop'}
                      className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0b1a2e]/50 text-white backdrop-blur transition-colors hover:bg-[#0b1a2e]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-4"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToScene(safeScene + 1)}
                      aria-label={zh ? '下一站' : 'Next stop'}
                      className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0b1a2e]/50 text-white backdrop-blur transition-colors hover:bg-[#0b1a2e]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-4"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <div className="pointer-events-none absolute inset-x-5 bottom-5 z-[5] hidden max-w-xl pr-4 sm:block lg:right-[23rem] xl:right-[24rem]">
                  <p className="break-words text-base font-extrabold text-white sm:text-lg">{activeScene.name}</p>
                  {activeScene.caption && (
                    <p className="mt-1 break-words text-xs leading-relaxed text-slate-200 sm:text-sm">
                      {activeScene.caption}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="absolute bottom-5 right-5 z-20 hidden w-[20rem] xl:w-[22rem] lg:block">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-navy/20">
                {activeHotspot ? (
                  <>
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-600 text-white">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">{detailLabel}</p>
                        <h3 className="mt-0.5 break-words text-lg font-extrabold leading-snug text-navy">
                          {activeHotspot.label}
                        </h3>
                      </div>
                    </div>
                    {activeHotspot.detail && (
                      <p className="mt-3 break-words text-sm leading-relaxed text-slate-600">{activeHotspot.detail}</p>
                    )}
                    {activeHotspot.statValue && (
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-4">
                        <span className="text-2xl font-black leading-none tabular-nums text-teal">
                          {activeHotspot.statValue}
                        </span>
                        {activeHotspot.statLabel && (
                          <span className="text-xs font-semibold uppercase leading-tight tracking-wide text-slate-500">
                            {activeHotspot.statLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">{detailLabel}</p>
                    <h3 className="mt-1 break-words text-lg font-extrabold text-navy">{activeScene.name}</h3>
                    <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">{activeScene.caption}</p>
                  </>
                )}
              </div>
            </div>
            </div>
          </div>

          <div className="mt-5 lg:hidden">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-navy/5 sm:p-6">
              {activeHotspot ? (
                <>
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-600 text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">{detailLabel}</p>
                      <h3 className="mt-0.5 break-words text-lg font-extrabold leading-snug text-navy">
                        {activeHotspot.label}
                      </h3>
                    </div>
                  </div>
                  {activeHotspot.detail && (
                    <p className="mt-3 break-words text-sm leading-relaxed text-slate-600">{activeHotspot.detail}</p>
                  )}
                  {activeHotspot.statValue && (
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-4">
                      <span className="text-2xl font-black leading-none tabular-nums text-teal">
                        {activeHotspot.statValue}
                      </span>
                      {activeHotspot.statLabel && (
                        <span className="text-xs font-semibold uppercase leading-tight tracking-wide text-slate-500">
                          {activeHotspot.statLabel}
                        </span>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal">{detailLabel}</p>
                  <h3 className="mt-1 break-words text-lg font-extrabold text-navy">{activeScene.name}</h3>
                  <p className="mt-2 break-words text-sm leading-relaxed text-slate-600">{activeScene.caption}</p>
                </>
              )}
              {activeScene.caption && activeHotspot && (
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
                  {activeScene.caption}
                </p>
              )}
            </div>
          </div>

          {count > 1 && (
            <div className="mt-6">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{sceneLabel}</p>
                <p className="text-xs font-medium text-slate-400 sm:hidden">{hotspotHint}</p>
              </div>
              <div role="tablist" aria-label={sceneLabel} className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {scenes.map((scene, index) => {
                  const selected = index === safeScene
                  return (
                    <button
                      key={scene.id || `${scene.name}-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => goToScene(index)}
                      onKeyDown={(event) => handleSceneKeyDown(event, index)}
                      className={cn(
                        'group relative h-20 overflow-hidden rounded-2xl border-2 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 motion-reduce:transition-none sm:h-24',
                        selected
                          ? 'border-teal shadow-lg shadow-teal/20'
                          : 'border-transparent ring-1 ring-slate-200 hover:ring-teal/50',
                      )}
                    >
                      {scene.image ? (
                        <img src={scene.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <span className="block h-full w-full bg-gradient-to-br from-sky-600 to-teal-700" />
                      )}
                      <span
                        aria-hidden
                        className={cn(
                          'absolute inset-0 bg-gradient-to-t to-transparent',
                          selected ? 'from-[#0b1a2e]/90 via-[#0b1a2e]/25' : 'from-[#0b1a2e]/85 via-[#0b1a2e]/15',
                        )}
                      />
                      <span
                        className={cn(
                          'absolute left-2.5 top-2.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-black',
                          selected ? 'bg-gradient-to-br from-sky-500 to-teal-600 text-white' : 'bg-[#0b1a2e]/70 text-white',
                        )}
                      >
                        {padIndex(index + 1)}
                      </span>
                      <span className="absolute inset-x-2.5 bottom-2.5 break-words text-xs font-bold leading-tight text-white drop-shadow sm:text-sm">
                        {scene.name}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {(button || note) && (
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {button ? (
              <Button asChild size="lg" className="h-12 w-full rounded-xl px-6 sm:w-auto">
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
