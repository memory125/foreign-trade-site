'use client'

import { useState } from 'react'
import { Play, Quote } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface VideoTestimonialItem {
  id?: string
  name: string
  role: string
  quote: string
  embed: string
  thumbnail: string
}

export function VideoTestimonials({ items }: { items: VideoTestimonialItem[] }) {
  const [active, setActive] = useState(0)
  const current = items[active]

  if (!current) return null

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
      <div>
        <div className="product-frame relative aspect-video overflow-hidden bg-navy">
          {current.embed ? (
            <iframe
              src={current.embed}
              title={current.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="h-full w-full"
            />
          ) : current.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={current.thumbnail} alt={current.name} className="h-full w-full object-cover" />
          ) : null}
        </div>

        <figure className="mt-8">
          <Quote className="h-8 w-8 text-teal/25" />
          <blockquote className="mt-4 text-lg font-medium leading-relaxed text-navy sm:text-xl">
            “{current.quote}”
          </blockquote>
          <figcaption className="mt-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
              {current.name.slice(0, 1)}
            </span>
            <div>
              <p className="text-sm font-bold text-navy">{current.name}</p>
              {current.role && <p className="text-xs text-muted-foreground">{current.role}</p>}
            </div>
          </figcaption>
        </figure>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item, index) => (
          <button
            key={item.id || index}
            type="button"
            onClick={() => setActive(index)}
            className={cn(
              'group flex items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-300',
              index === active
                ? 'border-teal bg-teal/5 shadow-sm'
                : 'border-slate-200/80 bg-white hover:border-teal/40 hover:shadow-md',
            )}
          >
            <span className="product-frame relative h-16 w-24 shrink-0">
              {item.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover" />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-navy text-white/40">
                  <Play className="h-4 w-4" />
                </span>
              )}
              <span
                className={cn(
                  'absolute inset-0 flex items-center justify-center bg-navy/40 transition-opacity',
                  index === active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                )}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-navy">
                  <Play className="ml-0.5 h-3.5 w-3.5" />
                </span>
              </span>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold text-navy">{item.name}</span>
              {item.role && <span className="mt-0.5 block truncate text-xs text-muted-foreground">{item.role}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
