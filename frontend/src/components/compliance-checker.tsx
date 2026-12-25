'use client'

import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight, Check, Clock, FileText, Percent, ShieldCheck, Tag } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface ComplianceDocument {
  id?: string
  doc: string
}

export interface ComplianceCertification {
  id?: string
  name: string
  note: string
}

export interface ComplianceMarket {
  id?: string
  code: string
  name: string
  summary: string
  tariff: string
  clearance: string
  labeling: string
  documents: ComplianceDocument[]
  certifications: ComplianceCertification[]
}

export interface ComplianceCheckerProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  marketLabel: string
  documentsLabel: string
  certsLabel: string
  labelingLabel: string
  tariffLabel: string
  clearanceLabel: string
  markets: ComplianceMarket[]
  button?: { label: string; href: string }
  note: string
}

export function ComplianceChecker({
  locale,
  eyebrow,
  heading,
  subheading,
  marketLabel,
  documentsLabel,
  certsLabel,
  labelingLabel,
  tariffLabel,
  clearanceLabel,
  markets,
  button,
  note,
}: ComplianceCheckerProps) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const uid = useId().replace(/:/g, '')

  const count = markets.length
  const safeActive = count > 0 ? Math.min(active, count - 1) : 0
  const market = markets[safeActive]

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (count < 2) return
      let next = index
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % count
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + count) % count
      else if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = count - 1
      else return
      event.preventDefault()
      setActive(next)
      tabRefs.current[next]?.focus()
    },
    [count],
  )

  if (!market) return null

  return (
    <section className="section-pad relative overflow-hidden bg-gradient-to-b from-slate-50 via-[#f2f8fb] to-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-8 h-96 w-96 rounded-full bg-sky-400/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-teal/10 blur-[110px]"
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div
          role="tablist"
          aria-label={marketLabel}
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
        >
          {markets.map((item, index) => {
            const selected = index === safeActive
            return (
              <button
                key={item.id || `${item.code}-${index}`}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                type="button"
                role="tab"
                id={`compliance-tab-${uid}-${index}`}
                aria-selected={selected}
                aria-controls={`compliance-panel-${uid}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  'flex min-h-[3.5rem] items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/60 focus-visible:ring-offset-2 motion-reduce:transition-none',
                  selected
                    ? 'border-navy bg-navy text-white shadow-lg shadow-navy/15'
                    : 'border-slate-200 bg-white text-navy hover:border-teal/50 hover:bg-teal/[0.03]',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-black tracking-wide',
                    selected ? 'bg-mint/20 text-mint' : 'bg-teal/10 text-teal',
                  )}
                >
                  {item.code}
                </span>
                <span className="min-w-0 break-words text-sm font-bold leading-tight">{item.name}</span>
              </button>
            )
          })}
        </div>

        <div
          key={safeActive}
          id={`compliance-panel-${uid}`}
          role="tabpanel"
          aria-labelledby={`compliance-tab-${uid}-${safeActive}`}
          className="block-stage-in mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5"
        >
          <div className="flex h-full min-w-0 flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            {market.summary && (
              <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                  <FileText className="h-4 w-4" />
                </span>
                <p className="min-w-0 break-words text-sm leading-relaxed text-slate-600">{market.summary}</p>
              </div>
            )}

            <div className="mt-6 flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <Check className="h-4 w-4" />
              </span>
              <h3 className="min-w-0 break-words text-base font-extrabold text-navy">{documentsLabel}</h3>
              {market.documents.length > 0 && (
                <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold tabular-nums text-slate-500">
                  {market.documents.length}
                </span>
              )}
            </div>

            {market.documents.length > 0 && (
              <ul className="mt-4 space-y-3">
                {market.documents.map((item, index) => (
                  <li key={item.id || `${item.doc}-${index}`} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="min-w-0 break-words text-sm font-medium leading-relaxed text-navy">
                      {item.doc}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-3 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <h3 className="min-w-0 break-words text-base font-extrabold text-navy">{certsLabel}</h3>
                </div>
                {market.certifications.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {market.certifications.map((cert, index) => (
                      <li
                        key={cert.id || `${cert.name}-${index}`}
                        className="flex min-w-0 items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2"
                      >
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                        <div className="min-w-0">
                          <p className="break-words text-sm font-bold leading-snug text-navy">{cert.name}</p>
                          {cert.note && (
                            <p className="mt-0.5 break-words text-xs leading-snug text-slate-500">{cert.note}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-5 py-1 shadow-sm sm:col-span-2 sm:px-5 sm:py-2">
                <div className="flex items-start gap-3 py-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Percent className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="break-words text-[11px] font-bold uppercase leading-tight tracking-wide text-slate-500">
                      {tariffLabel}
                    </p>
                    <p className="mt-1 break-words text-xl font-black leading-tight text-navy">{market.tariff || '—'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="break-words text-[11px] font-bold uppercase leading-tight tracking-wide text-slate-500">
                      {clearanceLabel}
                    </p>
                    <p className="mt-1 break-words text-xl font-black leading-tight text-navy">
                      {market.clearance || '—'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Tag className="h-4 w-4" />
                </span>
                <h3 className="min-w-0 break-words text-base font-extrabold text-navy">{labelingLabel}</h3>
              </div>
              {market.labeling && (
                <p className="mt-3 break-words text-sm leading-relaxed text-slate-600">{market.labeling}</p>
              )}
            </div>
          </div>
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
