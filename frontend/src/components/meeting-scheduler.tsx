'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, ChevronDown, Clock, Globe2, Timer } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface MeetingDuration {
  id?: string
  minutes: number
  label: string
}

export interface MeetingTimezone {
  id?: string
  label: string
  value: string
}

export interface MeetingSlot {
  id?: string
  time: string
  note: string
  available: boolean
}

export interface MeetingSchedulerProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  hostName: string
  hostRole: string
  hostNote: string
  dateLabel: string
  timeLabel: string
  timezoneLabel: string
  durationLabel: string
  summaryLabel: string
  durationUnit: string
  daysToShow: number
  durations: MeetingDuration[]
  timezones: MeetingTimezone[]
  slots: MeetingSlot[]
  button?: { label: string; href: string }
  note: string
}

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

function buildWeekdays(start: Date, count: number): Date[] {
  const result: Date[] = []
  const cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 1)
  let guard = 0
  while (result.length < count && guard < 60) {
    const day = cursor.getDay()
    if (day !== 0 && day !== 6) result.push(new Date(cursor))
    cursor.setDate(cursor.getDate() + 1)
    guard += 1
  }
  return result
}

function zoneParts(date: Date, timeZone: string) {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    })
    const map: Record<string, number> = {}
    formatter.formatToParts(date).forEach((part) => {
      if (part.type !== 'literal') map[part.type] = Number(part.value)
    })
    if (
      !Number.isFinite(map.year) ||
      !Number.isFinite(map.month) ||
      !Number.isFinite(map.day) ||
      !Number.isFinite(map.hour) ||
      !Number.isFinite(map.minute)
    ) {
      return null
    }
    return {
      year: map.year,
      month: map.month,
      day: map.day,
      hour: map.hour,
      minute: map.minute,
      second: Number.isFinite(map.second) ? map.second : 0,
    }
  } catch {
    return null
  }
}

function padTime(value: number) {
  return pad2(((value % 24) + 24) % 24)
}

function zonedTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string,
): Date {
  const target = Date.UTC(year, month, day, hour, minute)
  let timestamp = target
  for (let i = 0; i < 2; i += 1) {
    const parts = zoneParts(new Date(timestamp), timeZone)
    if (!parts) break
    const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second)
    const offset = asUtc - timestamp
    timestamp = target - offset
  }
  return new Date(timestamp)
}

function parseTime(value: string) {
  const [rawHour, rawMinute] = String(value || '').split(':')
  const hour = Number(rawHour)
  const minute = Number(rawMinute)
  return {
    hour: Number.isFinite(hour) ? Math.min(23, Math.max(0, Math.floor(hour))) : 9,
    minute: Number.isFinite(minute) ? Math.min(59, Math.max(0, Math.floor(minute))) : 0,
  }
}

function displaySlotTime(time: string, timeZone: string, hostTimeZone: string, date: Date | null) {
  const { hour, minute } = parseTime(time)
  const reference = date || new Date(2026, 0, 15)
  const utc = zonedTimeToUtc(
    reference.getFullYear(),
    reference.getMonth(),
    reference.getDate(),
    hour,
    minute,
    hostTimeZone,
  )
  try {
    const text = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(utc)
    return text || `${padTime(hour)}:${pad2(minute)}`
  } catch {
    return `${padTime(hour)}:${pad2(minute)}`
  }
}

function isoDate(date: Date | null) {
  if (!date) return ''
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`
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

export function MeetingScheduler({
  locale,
  eyebrow,
  heading,
  subheading,
  hostName,
  hostRole,
  hostNote,
  dateLabel,
  timeLabel,
  timezoneLabel,
  durationLabel,
  summaryLabel,
  durationUnit,
  daysToShow,
  durations,
  timezones,
  slots,
  button,
  note,
}: MeetingSchedulerProps) {
  const firstAvailable = Math.max(
    0,
    slots.findIndex((slot) => slot.available !== false),
  )
  const [activeSlot, setActiveSlot] = useState(firstAvailable)
  const [durationIndex, setDurationIndex] = useState(durations.length > 1 ? 1 : 0)
  const [tzIndex, setTzIndex] = useState(0)
  const [dateIndex, setDateIndex] = useState(0)
  const [dates, setDates] = useState<Date[] | null>(null)

  const dayCount = Math.min(10, Math.max(1, Number(daysToShow) || 5))

  useEffect(() => {
    setDates(buildWeekdays(new Date(), dayCount))
  }, [dayCount])

  const durationList: MeetingDuration[] = durations.length
    ? durations
    : [{ minutes: 30, label: '' }]
  const tzList: MeetingTimezone[] = timezones.length
    ? timezones
    : [{ label: 'Asia/Shanghai (GMT+8)', value: 'Asia/Shanghai' }]

  const safeSlotIndex = slots.length > 0 ? Math.min(activeSlot, slots.length - 1) : -1
  const activeSlotItem = safeSlotIndex >= 0 ? slots[safeSlotIndex] : null
  const selectedSlot = activeSlotItem && activeSlotItem.available !== false ? activeSlotItem : null
  const safeDurationIndex = Math.min(durationIndex, durationList.length - 1)
  const selectedDuration = durationList[safeDurationIndex]
  const safeTzIndex = Math.min(tzIndex, tzList.length - 1)
  const selectedTimezone = tzList[safeTzIndex]
  const hostTimezone = tzList[0]?.value || 'Asia/Shanghai'
  const selectedDate = dates && dates.length > 0 ? dates[Math.min(dateIndex, dates.length - 1)] : null

  const localeTag = locale === 'zh' ? 'zh-CN' : 'en-US'
  const weekdayFormatter = new Intl.DateTimeFormat(localeTag, { weekday: 'short' })
  const longDateFormatter = new Intl.DateTimeFormat(localeTag, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const selectedDateLabel = selectedDate ? longDateFormatter.format(selectedDate) : ''
  const selectedSlotTime = selectedSlot
    ? displaySlotTime(selectedSlot.time, selectedTimezone.value, hostTimezone, selectedDate)
    : '--:--'
  const durationText = selectedDuration.label || `${selectedDuration.minutes} ${durationUnit}`.trim()
  const hostInitial = (hostName || '?').trim().charAt(0).toUpperCase() || '?'

  const ctaHref =
    selectedSlot && button
      ? appendParams(button.href || '/contact', {
          date: isoDate(selectedDate),
          time: selectedSlot.time,
          tz: selectedTimezone.value,
          duration: String(selectedDuration.minutes || ''),
        })
      : ''

  return (
    <section className="section-pad relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-teal/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-8 h-80 w-80 rounded-full bg-sky-400/10 blur-[110px]"
      />
      <div className="container-shell relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={eyebrow} title={heading} description={subheading} />
          <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:w-auto lg:max-w-sm">
            <span className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-teal-600 text-lg font-black text-white">
              {hostInitial}
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
            </span>
            <div className="min-w-0">
              <p className="break-words text-sm font-extrabold text-navy">{hostName}</p>
              {hostRole && <p className="mt-0.5 break-words text-xs font-semibold text-teal">{hostRole}</p>}
              {hostNote && (
                <p className="mt-1 flex items-start gap-1.5 break-words text-xs leading-snug text-slate-500">
                  <Clock className="mt-0.5 h-3 w-3 shrink-0" />
                  <span className="min-w-0 break-words">{hostNote}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-teal" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{dateLabel}</p>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
                {dates === null
                  ? Array.from({ length: dayCount }).map((_, index) => (
                      <div
                        key={`skeleton-${index}`}
                        className="h-[4.5rem] rounded-2xl border border-slate-200 bg-slate-50"
                      />
                    ))
                  : dates.map((date, index) => {
                      const selected = index === Math.min(dateIndex, dates.length - 1)
                      const fullLabel = longDateFormatter.format(date)
                      return (
                        <button
                          key={date.toISOString()}
                          type="button"
                          aria-pressed={selected}
                          aria-label={fullLabel}
                          onClick={() => setDateIndex(index)}
                          className={cn(
                            'flex min-h-[4.5rem] flex-col items-center justify-center gap-1 rounded-2xl border px-1 py-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 focus-visible:ring-offset-2 motion-reduce:transition-none',
                            selected
                              ? 'border-transparent bg-navy text-white shadow-lg shadow-navy/20'
                              : 'border-slate-200 bg-white text-navy hover:border-teal/50 hover:bg-teal/[0.03]',
                          )}
                        >
                          <span
                            className={cn(
                              'break-words text-[10px] font-bold uppercase leading-none tracking-wide',
                              selected ? 'text-mint' : 'text-slate-400',
                            )}
                          >
                            {weekdayFormatter.format(date)}
                          </span>
                          <span className="text-xl font-extrabold leading-none tabular-nums">{date.getDate()}</span>
                          <span
                            aria-hidden
                            className={cn(
                              'mt-0.5 h-1.5 w-1.5 rounded-full',
                              selected ? 'bg-mint' : 'bg-transparent',
                            )}
                          />
                        </button>
                      )
                    })}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-teal" />
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{timeLabel}</p>
                </div>
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">
                  <Globe2 className="h-3 w-3 shrink-0" />
                  <span className="break-words">{selectedTimezone.label}</span>
                </span>
              </div>
              {slots.length === 0 ? (
                <p className="mt-3 rounded-2xl bg-slate-50 px-4 py-5 text-center text-sm text-slate-500">
                  {locale === 'zh' ? '暂无可预约时段。' : 'No meeting slots are configured yet.'}
                </p>
              ) : (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {slots.map((slot, index) => {
                    const available = slot.available !== false
                    const selected = Boolean(selectedSlot) && index === safeSlotIndex
                    const timeText = displaySlotTime(slot.time, selectedTimezone.value, hostTimezone, selectedDate)
                    return (
                      <button
                        key={slot.id || `${slot.time}-${index}`}
                        type="button"
                        disabled={!available}
                        aria-pressed={selected}
                        aria-label={`${timeText}${slot.note ? ` — ${slot.note}` : ''}`}
                        onClick={() => setActiveSlot(index)}
                        className={cn(
                          'inline-flex min-h-11 items-center justify-center rounded-full border px-2 text-sm font-bold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 focus-visible:ring-offset-2',
                          selected
                            ? 'border-transparent bg-teal text-white shadow-md shadow-teal/20'
                            : available
                              ? 'border-slate-200 bg-white text-navy hover:border-teal/50 hover:bg-teal/[0.03]'
                              : 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through',
                        )}
                      >
                        {timeText}
                      </button>
                    )
                  })}
                </div>
              )}
              {selectedSlot?.note && (
                <p className="mt-2.5 break-words text-xs leading-relaxed text-slate-500">{selectedSlot.note}</p>
              )}
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-teal" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{durationLabel}</p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {durationList.map((duration, index) => {
                  const selected = index === safeDurationIndex
                  return (
                    <button
                      key={duration.id || `${duration.minutes}-${index}`}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setDurationIndex(index)}
                      className={cn(
                        'inline-flex min-h-11 items-center justify-center rounded-full border px-5 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 focus-visible:ring-offset-2',
                        selected
                          ? 'border-transparent bg-teal text-white shadow-md shadow-teal/20'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-teal/50 hover:text-navy',
                      )}
                    >
                      {duration.label || `${duration.minutes} ${durationUnit}`.trim()}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-teal" />
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{timezoneLabel}</p>
              </div>
              <div className="relative mt-3">
                <Globe2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-teal" />
                <select
                  aria-label={timezoneLabel}
                  value={safeTzIndex}
                  onChange={(event) => setTzIndex(Number(event.target.value) || 0)}
                  className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm font-semibold text-navy shadow-sm outline-none transition-colors focus:border-teal focus:ring-2 focus:ring-teal/20"
                >
                  {tzList.map((timezone, index) => (
                    <option key={timezone.id || `${timezone.value}-${index}`} value={index}>
                      {timezone.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="relative min-w-0 overflow-hidden rounded-3xl bg-[#0f2238] p-5 text-white shadow-2xl shadow-navy/20 sm:p-6 lg:sticky lg:top-24">
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal-400/25 blur-[90px]"
            />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-600 text-white">
                  <Clock className="h-5 w-5" />
                </span>
                <p className="min-w-0 break-words text-sm font-bold uppercase tracking-[0.16em] text-slate-300">
                  {summaryLabel}
                </p>
              </div>

              <p className="mt-5 break-words text-4xl font-black leading-none tabular-nums text-white">
                {selectedSlotTime}
              </p>
              <p className="mt-2 break-words text-sm font-semibold text-mint">{durationText}</p>

              <div className="my-5 h-px bg-white/10" />

              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{dateLabel}</p>
                    <p className="mt-0.5 break-words text-sm font-semibold text-white">{selectedDateLabel || '—'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{timezoneLabel}</p>
                    <p className="mt-0.5 break-words text-sm font-semibold text-white">{selectedTimezone.label}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-teal-600 text-sm font-black text-white">
                  {hostInitial}
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0f2238] bg-emerald-400" />
                </span>
                <div className="min-w-0">
                  <p className="break-words text-sm font-bold text-white">{hostName}</p>
                  {hostRole && <p className="mt-0.5 break-words text-xs text-slate-400">{hostRole}</p>}
                </div>
              </div>

              {button && (
                <div className="mt-5">
                  {selectedSlot ? (
                    <Button asChild size="lg" className="h-12 w-full rounded-xl px-6">
                      <Link href={ctaHref}>
                        {button.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button size="lg" disabled className="h-12 w-full rounded-xl px-6">
                      {button.label}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              )}

              {note && <p className="mt-3 break-words text-xs leading-relaxed text-slate-400">{note}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
