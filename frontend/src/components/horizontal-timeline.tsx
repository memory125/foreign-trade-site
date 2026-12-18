'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export interface HorizontalTimelineItem {
  id?: string
  year: string
  title: string
  description: string
  image: string
}

export function HorizontalTimeline({ items }: { items: HorizontalTimelineItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const handleScroll = () => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
  }

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: direction * Math.min(360, el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="snap-x overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative flex w-max gap-6 pt-9">
          <span className="pointer-events-none absolute left-0 right-0 top-[7px] h-px bg-slate-200" />

          {items.map((item, index) => (
            <article key={item.id || index} className="relative w-[270px] shrink-0 snap-start sm:w-[330px]">
              <span className="absolute -top-[36px] left-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-teal bg-white">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              </span>

              <span className="inline-flex rounded-full bg-teal/10 px-3 py-1 text-xs font-black tracking-wider text-teal">
                {item.year}
              </span>

              {item.image && (
                <div className="product-frame mb-5 mt-3 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
              )}

              <h3 className="mt-3 text-lg font-extrabold leading-snug text-navy">{item.title}</h3>
              {item.description && (
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-teal transition-[width] duration-150 ease-out"
            style={{ width: `${12 + progress * 88}%` }}
          />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollBy(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-teal hover:text-teal"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollBy(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-teal hover:text-teal"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
