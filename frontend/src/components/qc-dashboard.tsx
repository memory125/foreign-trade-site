'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface QcDefectItem {
  id?: string
  label: string
  count: number
}

export interface QcStage {
  id?: string
  title: string
  subtitle: string
  status: 'passed' | 'flagged'
  passRate: number
  inspected: string
  defects: number
  description: string
  defectItems: QcDefectItem[]
}

export interface QcHighlight {
  id?: string
  value: string
  label: string
}

export interface QcDashboardProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  reportLabel: string
  reportId: string
  inspectorName: string
  inspectorRole: string
  passLabel: string
  inspectedLabel: string
  defectsLabel: string
  statusLabel: string
  defectTitle: string
  noDefects: string
  passedLabel: string
  flaggedLabel: string
  stages: QcStage[]
  highlights: QcHighlight[]
  button?: { label: string; href: string }
}

const RING_RADIUS = 46
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function QcDashboard({
  locale,
  eyebrow,
  heading,
  subheading,
  reportLabel,
  reportId,
  inspectorName,
  inspectorRole,
  passLabel,
  inspectedLabel,
  defectsLabel,
  statusLabel,
  defectTitle,
  noDefects,
  passedLabel,
  flaggedLabel,
  stages,
  highlights,
  button,
}: QcDashboardProps) {
  const [active, setActive] = useState(0)

  if (!stages.length) return null

  const activeIndex = Math.min(active, stages.length - 1)
  const current = stages[activeIndex]
  const flagged = current.status === 'flagged'
  const rate = Math.max(0, Math.min(100, current.passRate))
  const ringColor = flagged ? '#f59e0b' : '#14b8a6'
  const maxDefect = Math.max(1, ...current.defectItems.map((item) => item.count))
  const zh = locale === 'zh'
  const initials =
    inspectorName
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'QA'

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div
        className="pointer-events-none absolute -right-40 top-20 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={eyebrow} title={heading} description={subheading} />
          {highlights.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {highlights.map((item, index) => (
                <div
                  key={item.id || index}
                  className="min-w-[150px] flex-1 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-[0_24px_60px_-50px_rgba(11,26,46,0.5)] sm:flex-none"
                >
                  <p className="text-2xl font-black leading-none tracking-tight text-teal">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold leading-snug text-slate-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Stage checklist */}
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_40px_90px_-65px_rgba(11,26,46,0.55)] sm:p-5">
            <div className="flex items-center justify-between gap-3 px-2 pb-3 pt-1">
              <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                <ClipboardCheck className="h-4 w-4 text-teal" />
                {zh ? '质检环节' : 'Inspection stages'}
              </p>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-500">
                {stages.length} {zh ? '个环节' : 'stages'}
              </span>
            </div>

            <ol className="relative space-y-1.5">
              {stages.map((stage, index) => {
                const isActive = index === activeIndex
                const isFlagged = stage.status === 'flagged'
                return (
                  <li key={stage.id || index}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActive(index)}
                      className={cn(
                        'group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300',
                        isActive
                          ? 'border-teal/50 bg-teal/[0.05] shadow-[0_24px_60px_-45px_rgba(13,148,136,0.8)]'
                          : 'border-transparent bg-white hover:border-slate-200 hover:bg-slate-50',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-black transition-colors duration-300',
                          isActive
                            ? 'bg-teal text-white'
                            : isFlagged
                              ? 'bg-amber-100 text-amber-600'
                              : 'bg-slate-100 text-slate-500 group-hover:bg-white',
                        )}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                          <span
                            className={cn(
                              'text-sm font-extrabold sm:text-base',
                              isActive ? 'text-navy' : 'text-slate-700',
                            )}
                          >
                            {stage.title}
                          </span>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black',
                              isFlagged
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-teal/10 text-teal',
                            )}
                          >
                            {isFlagged ? (
                              <AlertTriangle className="h-3 w-3" />
                            ) : (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            )}
                            {stage.passRate}%
                          </span>
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {stage.subtitle}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Dashboard card */}
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_45px_100px_-65px_rgba(11,26,46,0.6)]">
            {/* Report header */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-navy px-6 py-5 text-white sm:px-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-teal">
                  {reportLabel}
                </p>
                <p className="mt-1 font-mono text-base font-extrabold tracking-wide text-white">
                  {reportId || '—'}
                </p>
              </div>
              {inspectorName && (
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/15 text-sm font-black text-teal ring-2 ring-teal/40">
                    {initials}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white">{inspectorName}</span>
                    <span className="block text-xs font-medium text-slate-400">
                      {inspectorRole}
                    </span>
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
                {/* Pass-rate ring */}
                <div
                  className="relative mx-auto h-36 w-36 sm:mx-0 sm:h-40 sm:w-40"
                  data-testid="qc-ring"
                  data-rate={rate}
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full -rotate-90"
                    role="img"
                    aria-label={`${passLabel}: ${rate}%`}
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="10"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={RING_RADIUS}
                      fill="none"
                      stroke={ringColor}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={RING_CIRCUMFERENCE * (1 - rate / 100)}
                      className="transition-[stroke-dashoffset,stroke] duration-700 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span
                      key={`${activeIndex}-rate`}
                      className="reveal-up text-3xl font-black tracking-tight text-navy sm:text-4xl"
                    >
                      {rate}%
                    </span>
                    <span
                      className={cn(
                        'mt-1 inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.16em]',
                        flagged ? 'text-amber-600' : 'text-teal',
                      )}
                    >
                      {flagged ? (
                        <AlertTriangle className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {flagged ? flaggedLabel : passedLabel}
                    </span>
                  </div>
                </div>

                {/* Key numbers */}
                <div key={`${activeIndex}-stats`} className="reveal-up grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {inspectedLabel}
                    </p>
                    <p
                      data-testid="qc-inspected"
                      className="mt-1.5 text-xl font-extrabold leading-tight text-navy"
                    >
                      {current.inspected || '—'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {defectsLabel}
                    </p>
                    <p
                      data-testid="qc-defects"
                      className={cn(
                        'mt-1.5 text-xl font-extrabold leading-tight',
                        current.defects > 0 ? 'text-amber-600' : 'text-navy',
                      )}
                    >
                      {current.defects}
                    </p>
                  </div>
                  <div className="col-span-2 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {statusLabel}
                    </p>
                    <span
                      data-testid="qc-status"
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black',
                        flagged
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-teal/10 text-teal',
                      )}
                    >
                      {flagged ? (
                        <AlertTriangle className="h-3.5 w-3.5" />
                      ) : (
                        <ShieldCheck className="h-3.5 w-3.5" />
                      )}
                      {flagged ? flaggedLabel : passedLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Defect breakdown */}
              <div key={`${activeIndex}-defects`} className="reveal-up mt-7">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
                  {defectTitle}
                </p>
                {current.defectItems.length > 0 ? (
                  <ul className="mt-4 space-y-3.5">
                    {current.defectItems.map((item, index) => (
                      <li key={item.id || index}>
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <span className="font-bold text-navy">{item.label}</span>
                          <span className="font-mono text-xs font-bold text-slate-500">
                            {item.count}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={cn(
                              'h-full rounded-full transition-[width] duration-500 ease-out',
                              flagged
                                ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                                : 'bg-gradient-to-r from-teal to-sky-400',
                            )}
                            style={{ width: `${(item.count / maxDefect) * 100}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-4 text-sm font-semibold text-slate-500">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    {noDefects}
                  </div>
                )}
              </div>

              {current.description && (
                <p
                  key={`${activeIndex}-desc`}
                  className="reveal-up mt-6 border-l-2 border-teal pl-4 text-sm leading-relaxed text-slate-600"
                >
                  {current.description}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teal" />
                  {zh
                    ? '每份报告均附时间戳照片与整改复验记录。'
                    : 'Every report ships with timestamped photos and re-check records.'}
                </p>
                {button && (
                  <Button asChild size="lg" className="rounded-full">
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
      </div>
    </section>
  )
}
