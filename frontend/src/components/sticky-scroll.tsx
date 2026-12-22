'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

export interface StickyStoryItem {
  id?: string
  eyebrow: string
  title: string
  description: string
  image: string
}

export function StickyScroll({
  items,
  imageSide,
}: {
  items: StickyStoryItem[]
  imageSide: 'left' | 'right'
}) {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const nodes = refs.current.filter(Boolean) as HTMLDivElement[]
    if (!nodes.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index || 0))
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [items.length])

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
      <div className={cn('hidden lg:block', imageSide === 'right' ? 'lg:order-2' : 'lg:order-1')}>
        <div className="lg:sticky lg:top-24">
          <div className="product-frame relative aspect-[4/3] overflow-hidden rounded-3xl bg-navy">
            {items.map((item, index) => (
              <div
                key={item.id || index}
                className={cn(
                  'absolute inset-0 transition-all duration-700 ease-out',
                  index === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                )}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />
                ) : null}
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 flex items-center gap-3">
              <span className="text-2xl font-black tabular-nums text-white">
                {String(active + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-8 bg-white/40" />
              <span className="text-xs font-semibold tabular-nums text-white/60">
                {String(items.length).padStart(2, '0')}
              </span>
            </div>
          </div>
          <div className="mt-4 flex gap-1.5">
            {items.map((item, index) => (
              <span
                key={item.id || index}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-500',
                  index === active ? 'bg-teal' : 'bg-slate-200',
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className={cn(imageSide === 'right' ? 'lg:order-1' : 'lg:order-2')}>
        {items.map((item, index) => (
          <div
            key={item.id || index}
            data-index={index}
            ref={(node) => {
              refs.current[index] = node
            }}
            className="flex flex-col justify-center py-8 first:pt-0 lg:min-h-[70vh] lg:py-0"
          >
            <div className="product-frame mb-6 aspect-[4/3] lg:hidden">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" className="h-full w-full object-cover" loading="lazy" />
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-black tabular-nums text-teal">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-6 bg-teal/40" />
              {item.eyebrow && (
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {item.eyebrow}
                </span>
              )}
            </div>
            <h3
              className={cn(
                'mt-4 text-2xl font-extrabold leading-tight tracking-tight transition-colors duration-300 sm:text-3xl',
                index === active ? 'text-navy' : 'text-slate-400',
              )}
            >
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
