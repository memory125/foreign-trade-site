'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface CarouselTestimonial {
  id?: string
  quote: string
  author: string
  role: string
  company: string
  avatar: string
}

export function TestimonialCarousel({
  items,
  autoplay = true,
  interval = 6,
}: {
  items: CarouselTestimonial[]
  autoplay?: boolean
  interval?: number
}) {
  const [active, setActive] = useState(0)
  const total = items.length

  useEffect(() => {
    if (!autoplay || total < 2) return
    const id = window.setInterval(() => setActive((value) => (value + 1) % total), interval * 1000)
    return () => window.clearInterval(id)
  }, [autoplay, interval, total])

  if (total === 0) return null
  const go = (direction: number) => setActive((value) => (value + direction + total) % total)
  const current = items[active]

  return (
    <div className="relative mx-auto max-w-4xl rounded-3xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-xl shadow-navy/5 sm:px-12 sm:py-16">
      <Quote className="mx-auto h-10 w-10 text-teal/25" />
      <div key={active} className="reveal-up">
        <blockquote className="mt-7 text-xl font-medium leading-[1.7] text-navy sm:text-3xl">
          “{current.quote}”
        </blockquote>
        <div className="mt-7 flex justify-center gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
        </div>
        <div className="mt-7 flex items-center justify-center gap-3">
          {current.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
          ) : (
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal/10 text-sm font-bold text-teal">
              {current.author.slice(0, 1)}
            </span>
          )}
          <div className="text-left">
            <p className="text-sm font-bold text-navy">{current.author}</p>
            <p className="text-xs text-muted-foreground">
              {current.role}{current.company ? ` · ${current.company}` : ''}
            </p>
          </div>
        </div>
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-teal hover:text-teal sm:-left-5"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-teal hover:text-teal sm:-right-5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="mt-8 flex justify-center gap-2">
            {items.map((item, index) => (
              <button
                key={item.id || index}
                type="button"
                aria-label={`Testimonial ${index + 1}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-1.5 rounded-full transition-all before:absolute before:-inset-x-1 before:-inset-y-3 before:content-['']",
                  active === index ? 'w-8 bg-teal' : 'w-3 bg-slate-300 hover:bg-slate-400',
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
