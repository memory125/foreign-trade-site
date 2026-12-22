'use client'

import { useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowRight, Check, FlaskConical, Sparkles } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

export interface FinishLabTag {
  id?: string
  label: string
}

export interface FinishLabMaterial {
  id?: string
  name: string
  code: string
  finish: string
  tint: string
  description: string
  spec: string
  durability: number
  corrosion: number
  value: number
  speed: number
  useCases: string
  tags: FinishLabTag[]
}

export interface FinishLabProps {
  locale: 'en' | 'zh'
  eyebrow: string
  heading: string
  subheading: string
  labLabel: string
  specLabel: string
  propertiesLabel: string
  useCasesLabel: string
  durabilityLabel: string
  corrosionLabel: string
  valueLabel: string
  speedLabel: string
  materials: FinishLabMaterial[]
  button?: { label: string; href: string }
  note: string
}

function safeTint(tint: string, fallback = '#cbd5e1') {
  const value = String(tint || '').trim()
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value) ? value : fallback
}

function finishStyle(finish: string, tint: string): CSSProperties {
  const base = safeTint(tint)
  switch (finish) {
    case 'brushed':
      return {
        backgroundColor: base,
        backgroundImage:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.24) 0 1px, rgba(255,255,255,0) 1px 3px, rgba(0,0,0,0.09) 3px 4px, rgba(255,255,255,0) 4px 6px), linear-gradient(115deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0) 32%, rgba(0,0,0,0.18) 68%, rgba(255,255,255,0.26) 100%)',
      }
    case 'polished':
      return {
        backgroundColor: base,
        backgroundImage:
          'linear-gradient(120deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.12) 22%, rgba(0,0,0,0.28) 48%, rgba(255,255,255,0.58) 64%, rgba(0,0,0,0.22) 84%, rgba(255,255,255,0.62) 100%)',
      }
    case 'anodized':
      return {
        backgroundColor: base,
        backgroundImage:
          'linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.05) 38%, rgba(0,0,0,0.3) 100%), repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 4px)',
      }
    case 'matte':
      return {
        backgroundColor: base,
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(145deg, rgba(255,255,255,0.34), rgba(0,0,0,0.22))',
        backgroundSize: '5px 5px, 100% 100%',
      }
    case 'copper':
      return {
        backgroundColor: '#b87333',
        backgroundImage:
          'linear-gradient(120deg, #f6d5b0 0%, #c98146 28%, #8a4b22 55%, #e7b07a 78%, #a65f2e 100%)',
      }
    case 'powder':
      return {
        backgroundColor: base,
        backgroundImage:
          'radial-gradient(rgba(0,0,0,0.16) 0.8px, transparent 1.2px), linear-gradient(140deg, rgba(255,255,255,0.4), rgba(0,0,0,0.24))',
        backgroundSize: '4px 4px, 100% 100%',
      }
    case 'wood':
      return {
        backgroundColor: '#8b5a2b',
        backgroundImage:
          'repeating-linear-gradient(92deg, rgba(60,30,10,0.36) 0 2px, transparent 2px 11px, rgba(255,220,170,0.18) 11px 13px, transparent 13px 22px), linear-gradient(100deg, #a9713f, #6b3f1d 55%, #8b5a2b)',
      }
    case 'carbon':
      return {
        backgroundColor: '#15181d',
        backgroundImage:
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.11) 0 2px, transparent 2px 5px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 5px), linear-gradient(135deg, #2a2f36, #0b0d10)',
      }
    default:
      return {
        backgroundColor: base,
        backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.45), rgba(0,0,0,0.2))',
      }
  }
}

function clampPercent(value: number) {
  const numeric = Number(value)
  if (!Number.isFinite(numeric)) return 0
  return Math.min(100, Math.max(0, numeric))
}

export function FinishLab({
  eyebrow,
  heading,
  subheading,
  labLabel,
  specLabel,
  propertiesLabel,
  useCasesLabel,
  durabilityLabel,
  corrosionLabel,
  valueLabel,
  speedLabel,
  materials,
  button,
  note,
}: FinishLabProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!materials.length) return null

  const active = Math.min(activeIndex, materials.length - 1)
  const material = materials[active]
  const plateStyle = finishStyle(material.finish, material.tint)
  const properties = [
    { key: 'durability', label: durabilityLabel, value: clampPercent(material.durability), color: '#0d9488' },
    { key: 'corrosion', label: corrosionLabel, value: clampPercent(material.corrosion), color: '#0ea5e9' },
    { key: 'value', label: valueLabel, value: clampPercent(material.value), color: '#f59e0b' },
    { key: 'speed', label: speedLabel, value: clampPercent(material.speed), color: '#6366f1' },
  ]
  const tags = material.tags || []

  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute -left-32 top-24 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <SectionHeading label={eyebrow} title={heading} description={subheading} />

        {/* Swatch picker */}
        <div
          className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4"
          role="group"
          aria-label={labLabel}
        >
          {materials.map((item, index) => {
            const isActive = index === active
            return (
              <button
                key={item.id || `${item.code}-${index}`}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'group flex min-w-0 items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/50 focus-visible:ring-offset-2 sm:p-3',
                  isActive
                    ? 'border-teal bg-teal/[0.05] shadow-[0_24px_50px_-40px_rgba(13,148,136,0.9)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                )}
              >
                <span
                  className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-inner ring-1 ring-inset ring-black/10 sm:h-12 sm:w-12"
                  style={finishStyle(item.finish, item.tint)}
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <span className="block break-words text-[13px] font-extrabold leading-tight text-navy sm:text-sm">
                    {item.name}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {item.code}
                    {isActive && (
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-teal text-white">
                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                      </span>
                    )}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Stage */}
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-5 text-white shadow-2xl shadow-navy/25 sm:p-7">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal/25 blur-[110px]"
              aria-hidden
            />
            <div className="relative flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-300">
                <FlaskConical className="h-4 w-4 text-mint" />
                {labLabel}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-mint ring-1 ring-inset ring-white/15">
                {material.code}
              </span>
            </div>

            <div className="relative mt-6 flex min-h-[15rem] items-center justify-center rounded-[1.5rem] bg-white/[0.04] p-5 ring-1 ring-inset ring-white/10 sm:min-h-[17rem] sm:p-8">
              <div
                key={`${material.code}-${active}`}
                className="finish-plate-in relative aspect-[16/10] w-full max-w-[26rem] overflow-hidden rounded-[1.4rem] shadow-[0_35px_60px_-25px_rgba(0,0,0,0.75)] ring-1 ring-inset ring-white/30"
                style={plateStyle}
              >
                {/* soft studio highlight */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      'linear-gradient(115deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 30%, rgba(0,0,0,0.18) 100%)',
                  }}
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute -left-1/4 top-0 h-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-2xl"
                  aria-hidden
                />
                {/* corner screws */}
                {[
                  'left-3 top-3',
                  'right-3 top-3',
                  'bottom-3 left-3',
                  'bottom-3 right-3',
                ].map((pos) => (
                  <span
                    key={pos}
                    className={cn(
                      'absolute flex h-3.5 w-3.5 items-center justify-center rounded-full bg-navy/50 ring-1 ring-white/40',
                      pos,
                    )}
                    aria-hidden
                  >
                    <span className="h-1 w-1 rounded-full bg-white/70" />
                  </span>
                ))}
                <span className="absolute bottom-4 left-4 rounded-full bg-navy/70 px-3 py-1 font-mono text-[11px] font-extrabold tracking-[0.14em] text-white backdrop-blur-sm ring-1 ring-inset ring-white/20">
                  {material.code}
                </span>
                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-teal shadow-lg">
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                  {specLabel}
                </p>
                <p className="mt-1 text-sm font-bold leading-snug text-white">
                  {material.spec || material.name}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                  {useCasesLabel}
                </p>
                <p className="mt-1 text-sm font-bold leading-snug text-mint">
                  {material.useCases || '—'}
                </p>
              </div>
            </div>
          </div>

          {/* Info card */}
          <div className="flex flex-col rounded-[2rem] border border-slate-200 bg-slate-50/70 p-5 shadow-[0_40px_90px_-70px_rgba(11,26,46,0.5)] sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-teal">
                  {material.code}
                </p>
                <h3 className="mt-1.5 text-2xl font-black tracking-tight text-navy sm:text-[1.7rem]">
                  {material.name}
                </h3>
              </div>
              <span
                className="block h-12 w-12 shrink-0 rounded-2xl shadow-md ring-1 ring-inset ring-black/10"
                style={finishStyle(material.finish, material.tint)}
                aria-hidden
              />
            </div>

            {material.description && (
              <p className="mt-4 text-sm leading-relaxed text-slate-500">{material.description}</p>
            )}

            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tags.map((tag, index) => (
                  <span
                    key={tag.id || index}
                    className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-inset ring-slate-200"
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            )}

            <div className="my-6 h-px bg-slate-200" />

            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400">
              {propertiesLabel}
            </p>
            <div className="mt-4 space-y-4">
              {properties.map((prop) => (
                <div key={prop.key}>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-bold text-slate-600">{prop.label}</span>
                    <span className="font-black tabular-nums text-navy">{Math.round(prop.value)}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/80">
                    <div
                      className="h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none"
                      style={{ width: `${prop.value}%`, backgroundColor: prop.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {(button || note) && (
              <div className="mt-auto pt-7">
                {button && (
                  <Button asChild size="lg" className="h-12 w-full rounded-xl">
                    <Link href={button.href}>
                      {button.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                {note && <p className="mt-3 text-xs leading-relaxed text-slate-400">{note}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
