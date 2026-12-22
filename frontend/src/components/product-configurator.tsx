'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface ConfiguratorOption {
  id?: string
  label: string
  code: string
  note: string
  priceDelta: number
  leadDelta: number
}

export interface ConfiguratorGroup {
  id?: string
  name: string
  options: ConfiguratorOption[]
}

export interface ProductConfiguratorProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  badge: string
  productName: string
  baseSku: string
  image: string
  summary: string
  basePrice: number
  currency: string
  priceUnit: string
  baseMoq: number
  moqUnit: string
  baseLeadTime: number
  leadUnit: string
  modelLabel: string
  summaryTitle: string
  groups: ConfiguratorGroup[]
  button?: { label: string; href: string }
  note: string
}

function formatMoney(value: number) {
  const digits = Math.abs(value) < 1 ? 3 : 2
  return value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}

function formatInt(value: number) {
  return Math.round(value).toLocaleString('en-US')
}

export function ProductConfigurator({
  locale,
  eyebrow,
  heading,
  subheading,
  badge,
  productName,
  baseSku,
  image,
  summary,
  basePrice,
  currency,
  priceUnit,
  baseMoq,
  moqUnit,
  baseLeadTime,
  leadUnit,
  modelLabel,
  summaryTitle,
  groups,
  button,
  note,
}: ProductConfiguratorProps) {
  const [selected, setSelected] = useState<number[]>(() => groups.map(() => 0))

  if (!groups.length) return null

  const activeIndex = (groupIndex: number) => {
    const value = selected[groupIndex] ?? 0
    return value >= 0 && value < groups[groupIndex].options.length ? value : 0
  }

  const chosen = groups.map((group, groupIndex) => group.options[activeIndex(groupIndex)])
  const unitPrice =
    basePrice + chosen.reduce((sum, option) => sum + (option?.priceDelta || 0), 0)
  const leadTime =
    baseLeadTime + chosen.reduce((sum, option) => sum + (option?.leadDelta || 0), 0)
  const modelCode = [baseSku, ...chosen.map((option) => option?.code).filter(Boolean)].join('-')

  const select = (groupIndex: number, optionIndex: number) => {
    setSelected((prev) => {
      const next = groups.map((_, index) => prev[index] ?? 0)
      next[groupIndex] = optionIndex
      return next
    })
  }

  const buildHref = (href: string) => {
    const params = new URLSearchParams()
    params.set('model', modelCode)
    params.set(
      'config',
      groups
        .map((group, groupIndex) => `${group.name}: ${chosen[groupIndex]?.label || ''}`)
        .join(' | '),
    )
    const [path, query] = href.split('?')
    return `${path}?${query ? `${query}&` : ''}${params.toString()}`
  }

  const labels =
    locale === 'zh'
      ? { unitPrice: '单价', moq: '起订量', lead: '交期' }
      : { unitPrice: 'Unit price', moq: 'MOQ', lead: 'Lead time' }

  return (
    <section className="section-pad relative overflow-hidden bg-slate-50">
      <div
        className="pointer-events-none absolute -right-40 top-16 h-[28rem] w-[28rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          {/* Live preview card */}
          <div className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-[0_50px_100px_-60px_rgba(11,26,46,0.9)] sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal/30 blur-[100px]"
                aria-hidden
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  {badge && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-teal ring-1 ring-inset ring-white/15">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                      {badge}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    {summaryTitle}
                  </span>
                </div>

                <div className="mt-5 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  {image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt={productName} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy to-teal text-3xl font-black tracking-widest text-white/40">
                      {baseSku}
                    </div>
                  )}
                </div>

                <h3 className="mt-6 text-2xl font-extrabold tracking-tight sm:text-[1.75rem]">
                  {productName}
                </h3>
                {summary && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{summary}</p>
                )}

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {modelLabel}
                  </p>
                  <p
                    data-testid="configurator-model"
                    className="mt-1 break-all font-mono text-sm font-bold text-teal"
                  >
                    {modelCode}
                  </p>
                </div>

                <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/15">
                  <div className="bg-navy px-4 py-4">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {labels.unitPrice}
                    </dt>
                    <dd
                      data-testid="configurator-price"
                      className="mt-1 text-lg font-black leading-none text-teal sm:text-xl"
                    >
                      {currency}
                      {formatMoney(unitPrice)}
                    </dd>
                    <dd className="mt-1 text-[10px] font-medium text-slate-400">{priceUnit}</dd>
                  </div>
                  <div className="bg-navy px-4 py-4">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {labels.moq}
                    </dt>
                    <dd className="mt-1 text-lg font-black leading-none text-white sm:text-xl">
                      {formatInt(baseMoq)}
                    </dd>
                    <dd className="mt-1 text-[10px] font-medium text-slate-400">{moqUnit}</dd>
                  </div>
                  <div className="bg-navy px-4 py-4">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {labels.lead}
                    </dt>
                    <dd
                      data-testid="configurator-lead"
                      className="mt-1 text-lg font-black leading-none text-white sm:text-xl"
                    >
                      {leadTime}
                    </dd>
                    <dd className="mt-1 text-[10px] font-medium text-slate-400">{leadUnit}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Option groups */}
          <div className="space-y-4">
            {groups.map((group, groupIndex) => {
              const current = activeIndex(groupIndex)
              const activeOption = group.options[current]
              return (
                <div
                  key={group.id || groupIndex}
                  className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-[0_30px_70px_-55px_rgba(11,26,46,0.5)] sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-[11px] font-black text-white">
                        {String(groupIndex + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-base font-extrabold text-navy sm:text-lg">
                        {group.name}
                      </h3>
                    </div>
                    {activeOption && (
                      <span className="hidden text-xs font-bold text-teal sm:block">
                        {activeOption.label}
                      </span>
                    )}
                  </div>

                  <div
                    className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    role="group"
                    aria-label={group.name}
                  >
                    {group.options.map((option, optionIndex) => {
                      const isActive = optionIndex === current
                      return (
                        <button
                          key={option.id || optionIndex}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => select(groupIndex, optionIndex)}
                          className={cn(
                            'group relative flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200',
                            isActive
                              ? 'border-teal bg-teal/[0.06] shadow-[0_16px_34px_-24px_rgba(13,148,136,0.8)]'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                          )}
                        >
                          <span className="min-w-0">
                            <span
                              className={cn(
                                'block text-sm font-bold',
                                isActive ? 'text-navy' : 'text-slate-700',
                              )}
                            >
                              {option.label}
                            </span>
                            {option.note && (
                              <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                                {option.note}
                              </span>
                            )}
                            {(option.priceDelta !== 0 || option.leadDelta !== 0) && (
                              <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-bold">
                                {option.priceDelta !== 0 && (
                                  <span
                                    className={
                                      option.priceDelta > 0 ? 'text-navy' : 'text-teal'
                                    }
                                  >
                                    {option.priceDelta > 0 ? '+' : '−'}
                                    {currency}
                                    {formatMoney(Math.abs(option.priceDelta))}
                                  </span>
                                )}
                                {option.leadDelta !== 0 && (
                                  <span className="text-slate-500">
                                    {option.leadDelta > 0 ? '+' : '−'}
                                    {Math.abs(option.leadDelta)} {leadUnit}
                                  </span>
                                )}
                              </span>
                            )}
                          </span>
                          <span
                            className={cn(
                              'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all',
                              isActive
                                ? 'border-teal bg-teal text-white'
                                : 'border-slate-300 bg-white text-transparent group-hover:border-slate-400',
                            )}
                          >
                            <Check className="h-3 w-3" strokeWidth={3.5} />
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}

            <div className="flex flex-col gap-5 rounded-[1.75rem] border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              {note && (
                <p className="max-w-md text-xs leading-relaxed text-slate-500">{note}</p>
              )}
              {button && (
                <Button asChild size="lg" className="shrink-0 rounded-full">
                  <Link href={buildHref(button.href)}>
                    {button.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
