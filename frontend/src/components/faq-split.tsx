'use client'

import { useState } from 'react'
import { ArrowRight, HelpCircle, Minus, Plus } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export interface FaqSplitItem {
  id?: string
  question: string
  answer: string
}

export function FaqSplit({
  label,
  heading,
  description,
  note,
  contactLabel,
  contactHref,
  items,
}: {
  label: string
  heading: string
  description: string
  note: string
  contactLabel: string
  contactHref: string
  items: FaqSplitItem[]
}) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section-pad bg-slate-50">
      <div className="container-shell grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-2">
            <span className="h-px w-7 bg-teal" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{label}</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
            {heading}
          </h2>
          {description && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>}

          {(note || (contactLabel && contactHref)) && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_28px_70px_-50px_rgba(11,26,46,0.5)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <HelpCircle className="h-5 w-5" />
              </span>
              {note && <p className="mt-4 text-sm leading-relaxed text-slate-600">{note}</p>}
              {contactLabel && contactHref && (
                <Link
                  href={contactHref}
                  className="mt-4 inline-flex items-center gap-2 py-2 text-sm font-bold text-navy transition-colors hover:text-teal"
                >
                  {contactLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="space-y-3">
          {items.map((item, index) => {
            const isOpen = open === index
            return (
              <div
                key={item.id || index}
                className={cn(
                  'rounded-2xl border bg-white transition-all duration-300',
                  isOpen
                    ? 'border-teal/40 shadow-[0_28px_70px_-50px_rgba(13,148,136,0.65)]'
                    : 'border-slate-200 hover:border-slate-300',
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-split-panel-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className="flex items-start gap-4">
                    <span
                      className={cn(
                        'mt-1 text-xs font-black tracking-wider transition-colors',
                        isOpen ? 'text-teal' : 'text-slate-300',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base font-bold leading-snug text-navy sm:text-lg">{item.question}</span>
                  </span>
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
                      isOpen ? 'bg-teal text-white' : 'bg-slate-100 text-navy',
                    )}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  id={`faq-split-panel-${index}`}
                  aria-hidden={!isOpen}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 ease-out',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 pl-[3.25rem] text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pb-7 sm:pl-[3.75rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
