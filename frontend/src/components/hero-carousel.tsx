'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface CarouselSlide {
  id?: string
  eyebrow: string
  title: string
  subtitle: string
  image: string
  buttonLabel: string
  buttonHref: string
}

export function HeroCarousel({
  slides,
  autoplay = true,
  interval = 5,
}: {
  slides: CarouselSlide[]
  autoplay?: boolean
  interval?: number
}) {
  const [active, setActive] = useState(0)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const total = slides.length

  useEffect(() => {
    if (!autoplay || total < 2) return
    const id = window.setInterval(() => setActive((value) => (value + 1) % total), interval * 1000)
    return () => window.clearInterval(id)
  }, [autoplay, interval, total])

  if (total === 0) return null

  const go = (direction: number) => setActive((value) => (value + direction + total) % total)

  return (
    <section
      className="relative h-[78vh] min-h-[560px] w-full overflow-hidden bg-navy"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        const point = event.touches[0]
        touch.current = { x: point.clientX, y: point.clientY }
      }}
      onTouchEnd={(event) => {
        const start = touch.current
        touch.current = null
        if (!start) return
        const point = event.changedTouches[0]
        const dx = point.clientX - start.x
        const dy = point.clientY - start.y
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1)
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id || index}
          aria-hidden={index !== active}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000 ease-in-out',
            index === active ? 'z-10 opacity-100' : 'z-0 opacity-0',
          )}
        >
          {slide.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={slide.image}
              alt={slide.title}
              className={cn(
                'h-full w-full object-cover',
                index === active && 'animate-kenburns',
              )}
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-navy to-teal" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
        </div>
      ))}

      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="container-shell relative flex h-full items-center">
          <div key={active} className="max-w-2xl reveal-up">
            {slides[active].eyebrow && (
              <div className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                {slides[active].eyebrow}
              </div>
            )}
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {slides[active].title}
            </h1>
            {slides[active].subtitle && (
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {slides[active].subtitle}
              </p>
            )}
            {slides[active].buttonLabel && (
              <Button asChild size="lg" className="pointer-events-auto mt-9 bg-teal text-white">
                <Link href={slides[active].buttonHref || '/contact'}>
                  {slides[active].buttonLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>

      {total > 1 && (
        <>
          <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id || index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-1.5 rounded-full transition-all duration-500 before:absolute before:-inset-x-1 before:-inset-y-4 before:content-['']",
                  index === active ? 'w-9 bg-teal' : 'w-3 bg-white/50 hover:bg-white',
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="absolute bottom-5 left-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy/40 text-white backdrop-blur transition hover:bg-navy/60 sm:bottom-auto sm:left-8 sm:top-1/2 sm:h-11 sm:w-11 sm:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
            className="absolute bottom-5 right-5 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy/40 text-white backdrop-blur transition hover:bg-navy/60 sm:bottom-auto sm:right-8 sm:top-1/2 sm:h-11 sm:w-11 sm:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </section>
  )
}
