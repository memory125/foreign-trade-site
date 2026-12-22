'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Clock, Globe2, Mail, MapPin, Moon, Phone, Sun } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface GlobalOffice {
  id?: string
  city: string
  country: string
  code: string
  timezone: string
  role: string
  address: string
  phone: string
  email: string
  openHour: number
  closeHour: number
  isHq: boolean
}

export interface GlobalOfficesProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  hqLabel: string
  localTimeLabel: string
  openLabel: string
  closedLabel: string
  yourTimeLabel: string
  offices: GlobalOffice[]
  button?: { label: string; href: string }
  note: string
}

interface OfficeClock {
  time: string
  seconds: string
  hour: number
  offset: string
  isDay: boolean
  isOpen: boolean
  valid: boolean
}

const FALLBACK_CLOCK: OfficeClock = {
  time: '--:--',
  seconds: '--',
  hour: 12,
  offset: '',
  isDay: true,
  isOpen: false,
  valid: false,
}

function getClock(now: Date, timezone: string, openHour: number, closeHour: number): OfficeClock {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(now)
    const read = (type: string) => parts.find((part) => part.type === type)?.value || '0'
    const hour = Number(read('hour')) % 24
    const minute = read('minute')
    const second = read('second')
    let offset = ''
    try {
      const offsetPart = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'shortOffset',
      })
        .formatToParts(now)
        .find((part) => part.type === 'timeZoneName')?.value
      if (offsetPart) {
        const normalized = offsetPart.replace('GMT', 'UTC')
        offset = normalized === 'UTC' ? 'UTC+0' : normalized
      }
    } catch {
      offset = ''
    }
    const start = Number.isFinite(openHour) ? Math.round(openHour) : 9
    const end = Number.isFinite(closeHour) ? Math.round(closeHour) : 18
    const isOpen = start <= end ? hour >= start && hour < end : hour >= start || hour < end
    return {
      time: `${String(hour).padStart(2, '0')}:${minute}`,
      seconds: second,
      hour,
      offset,
      isDay: hour >= 6 && hour < 18,
      isOpen,
      valid: true,
    }
  } catch {
    return FALLBACK_CLOCK
  }
}

export function GlobalOffices({
  eyebrow,
  heading,
  subheading,
  hqLabel,
  localTimeLabel,
  openLabel,
  closedLabel,
  yourTimeLabel,
  offices,
  button,
  note,
}: GlobalOfficesProps) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const clocks = useMemo(() => {
    if (!now) return null
    return offices.map((office) =>
      getClock(now, office.timezone, Number(office.openHour), Number(office.closeHour)),
    )
  }, [now, offices])

  const yourClock = now
    ? {
        time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
        seconds: String(now.getSeconds()).padStart(2, '0'),
        isDay: now.getHours() >= 6 && now.getHours() < 18,
      }
    : null

  if (!offices.length) return null

  const gridClass =
    offices.length === 1
      ? 'grid-cols-1'
      : offices.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : offices.length === 3
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          : offices.length === 4
            ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'

  return (
    <section className="section-pad relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-[130px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={eyebrow} title={heading} description={subheading} light />
          <div className="inline-flex shrink-0 items-center gap-3 self-start rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 lg:self-auto">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint/10 text-mint ring-1 ring-inset ring-mint/25">
              {yourClock && !yourClock.isDay ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </span>
            <span>
              <span className="block text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                {yourTimeLabel}
              </span>
              <span className="mt-0.5 flex items-baseline gap-1 font-black tabular-nums text-white">
                <span className="text-lg leading-none">{yourClock ? yourClock.time : '--:--'}</span>
                <span className="text-[11px] font-bold text-slate-400">
                  :{yourClock ? yourClock.seconds : '--'}
                </span>
              </span>
            </span>
          </div>
        </div>

        <div className={cn('mt-10 grid grid-cols-1 gap-4', gridClass)}>
          {offices.map((office, index) => {
            const clock = clocks ? clocks[index] : null
            const isHq = Boolean(office.isHq)
            return (
              <article
                key={office.id || `${office.code}-${index}`}
                className={cn(
                  'flex min-w-0 flex-col rounded-[1.75rem] border p-5 backdrop-blur-sm transition-colors duration-300',
                  isHq
                    ? 'border-teal/50 bg-white/[0.09] shadow-[0_35px_70px_-45px_rgba(45,212,191,0.55)]'
                    : 'border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-black tracking-wide text-white',
                        isHq
                          ? 'bg-gradient-to-br from-teal-400 to-teal-600 shadow-lg shadow-teal/30'
                          : 'bg-white/10 ring-1 ring-inset ring-white/15',
                      )}
                    >
                      {office.code}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="truncate text-lg font-extrabold leading-tight text-white">
                          {office.city}
                        </h3>
                        {isHq && (
                          <span className="rounded-full bg-mint/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-mint ring-1 ring-inset ring-mint/25">
                            {hqLabel}
                          </span>
                        )}
                      </div>
                      {office.country && (
                        <p className="mt-0.5 truncate text-xs font-semibold text-slate-400">
                          {office.country}
                        </p>
                      )}
                    </div>
                  </div>
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                      clock?.isDay
                        ? 'bg-amber-400/15 text-amber-300 ring-1 ring-inset ring-amber-300/30'
                        : 'bg-white/[0.06] text-slate-300 ring-1 ring-inset ring-white/10',
                    )}
                    aria-hidden
                  >
                    {clock?.isDay ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  </span>
                </div>

                {office.role && (
                  <p className="mt-3 text-xs font-bold leading-snug text-teal">{office.role}</p>
                )}

                <div className="mt-5 rounded-2xl border border-white/10 bg-[#0a1829]/70 px-4 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                      <Clock className="h-3.5 w-3.5 text-mint" />
                      {localTimeLabel}
                    </span>
                    {clock?.offset && (
                      <span className="rounded-full bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] font-bold text-slate-300 ring-1 ring-inset ring-white/10">
                        {clock.offset}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-end justify-between gap-3">
                    <p className="flex items-baseline gap-1 font-black leading-none tabular-nums text-white">
                      <span className="text-[1.85rem] tracking-tight">{clock ? clock.time : '--:--'}</span>
                      <span className="text-sm font-bold text-slate-400">
                        :{clock ? clock.seconds : '--'}
                      </span>
                    </p>
                    <span
                      className={cn(
                        'mb-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold',
                        clock?.isOpen
                          ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/25'
                          : 'bg-white/[0.06] text-slate-400 ring-1 ring-inset ring-white/10',
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          clock?.isOpen ? 'bg-emerald-400' : 'bg-slate-500',
                        )}
                      />
                      {clock?.isOpen ? openLabel : closedLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 text-xs">
                  {office.address && (
                    <p className="flex items-start gap-2 leading-relaxed text-slate-300">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span className="min-w-0 break-words">{office.address}</span>
                    </p>
                  )}
                  {office.phone && (
                    <a
                      href={`tel:${office.phone.replace(/[^+\d]/g, '')}`}
                      className="flex items-center gap-2 rounded-md font-semibold text-slate-300 transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/50"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span className="min-w-0 break-words">{office.phone}</span>
                    </a>
                  )}
                  {office.email && (
                    <a
                      href={`mailto:${office.email}`}
                      className="flex items-center gap-2 rounded-md font-semibold text-slate-300 transition-colors hover:text-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint/50"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                      <span className="min-w-0 break-all">{office.email}</span>
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {(button || note) && (
          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {note ? (
              <p className="flex max-w-2xl items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                <span>{note}</span>
              </p>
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
