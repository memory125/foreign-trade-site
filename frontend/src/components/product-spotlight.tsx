'use client'

import { useRef, useState, type MouseEvent } from 'react'
import { ArrowUpRight, Check, ZoomIn } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface SpotlightSpec {
  label: string
  value: string
}

export interface ProductSpotlightData {
  locale: 'en' | 'zh'
  badge: string
  name: string
  tagline: string
  price: string
  priceNote: string
  images: string[]
  features: string[]
  specs: SpotlightSpec[]
  button?: { label: string; href: string }
  secondary?: { label: string; href: string }
}

export function ProductSpotlight({
  locale,
  badge,
  name,
  tagline,
  price,
  priceNote,
  images,
  features,
  specs,
  button,
  secondary,
}: ProductSpotlightData) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const current = images[active] || images[0] || ''

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const img = imgRef.current
    if (!img) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    img.style.transformOrigin = `${x}% ${y}%`
  }

  return (
    <section className="section-pad relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute -left-40 top-24 h-[26rem] w-[26rem] rounded-full bg-teal/10 blur-[130px]"
        aria-hidden
      />
      <div className="container-shell relative">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:gap-14">
          <div>
            <div
              onMouseOver={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={handleMove}
              className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 shadow-[0_40px_90px_-55px_rgba(11,26,46,0.6)]"
            >
              {current ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={current}
                  ref={imgRef}
                  src={current}
                  alt={name}
                  className={cn(
                    'h-full w-full object-cover transition-transform duration-200 ease-out will-change-transform',
                    zoom ? 'scale-[1.85]' : 'scale-100',
                  )}
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-navy to-teal" />
              )}
              <span
                className={cn(
                  'pointer-events-none absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-full bg-navy/70 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm transition-opacity duration-300 sm:flex',
                  zoom ? 'opacity-0' : 'opacity-100',
                )}
              >
                <ZoomIn className="h-3.5 w-3.5" />
                {locale === 'zh' ? '悬停放大查看' : 'Hover to zoom'}
              </span>
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {images.map((src, index) => (
                  <button
                    key={`${src}-${index}`}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`${name} ${index + 1}`}
                    aria-current={active === index}
                    className={cn(
                      'h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 bg-slate-100 transition-all duration-200 sm:h-24 sm:w-24',
                      active === index
                        ? 'border-teal shadow-[0_14px_30px_-16px_rgba(13,148,136,0.8)]'
                        : 'border-transparent opacity-65 hover:opacity-100',
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col">
            {badge && (
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-teal">
                {badge}
              </span>
            )}
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl lg:text-[2.6rem]">
              {name}
            </h2>
            {tagline && <p className="mt-4 text-base leading-relaxed text-slate-600">{tagline}</p>}

            {(price || priceNote) && (
              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-slate-200 py-5">
                {price && (
                  <span className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">{price}</span>
                )}
                {priceNote && (
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{priceNote}</span>
                )}
              </div>
            )}

            {features.length > 0 && (
              <ul className="mt-6 space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            )}

            {specs.length > 0 && (
              <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 xl:grid-cols-4">
                {specs.map((spec, index) => (
                  <div key={index} className="bg-white px-4 py-3.5">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-navy">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {(button || secondary) && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {button && (
                  <Button asChild size="lg" className="rounded-full">
                    <Link href={button.href}>
                      {button.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                {secondary && (
                  <Button asChild size="lg" variant="outline" className="rounded-full border-slate-300 text-navy">
                    <Link href={secondary.href}>{secondary.label}</Link>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
