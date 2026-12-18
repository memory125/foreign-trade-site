'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface GalleryTile {
  id?: string
  title: string
  category: string
  description: string
  image: string
}

export function FilterableGallery({
  items,
  allLabel,
}: {
  items: GalleryTile[]
  allLabel: string
}) {
  const categories = useMemo(() => {
    const seen: string[] = []
    items.forEach((item) => {
      if (item.category && !seen.includes(item.category)) seen.push(item.category)
    })
    return seen
  }, [items])

  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState<number | null>(null)

  const visible = useMemo(
    () => (filter === 'all' ? items : items.filter((item) => item.category === filter)),
    [filter, items],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null)
      if (event.key === 'ArrowRight') setOpen((current) => (current === null ? null : (current + 1) % visible.length))
      if (event.key === 'ArrowLeft') setOpen((current) => (current === null ? null : (current - 1 + visible.length) % visible.length))
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, visible.length])

  const current = open !== null ? visible[open] : null

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {[{ label: allLabel, value: 'all' }, ...categories.map((category) => ({ label: category, value: category }))].map(
          (option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                setFilter(option.value)
                setOpen(null)
              }}
              className={cn(
                'rounded-full border px-5 py-2.5 text-sm font-semibold transition',
                filter === option.value
                  ? 'border-teal bg-teal text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-teal/40 hover:text-navy',
              )}
            >
              {option.label}
            </button>
          ),
        )}
      </div>

      <div className="mt-10 grid auto-rows-[170px] grid-cols-2 gap-4 sm:auto-rows-[210px] lg:grid-cols-4">
        {visible.map((item, index) => (
          <button
            key={item.id || index}
            type="button"
            onClick={() => setOpen(index)}
            className={cn(
              'product-frame group relative overflow-hidden text-left',
              index % 6 === 0 && 'col-span-2 row-span-2',
              index % 6 === 3 && 'col-span-2',
            )}
          >
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              {item.category && (
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal">
                  {item.category}
                </span>
              )}
              <h3 className="mt-1 text-sm font-bold text-white sm:text-base">{item.title}</h3>
            </div>
            <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-lg leading-none">+</span>
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-navy shadow-sm transition hover:bg-teal hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="bg-navy">
              {current.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={current.image} alt={current.title} className="mx-auto max-h-[65vh] w-auto object-contain" />
              ) : null}
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
              <div className="max-w-xl">
                {current.category && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal">
                    {current.category}
                  </span>
                )}
                <h3 className="mt-2 text-2xl font-extrabold text-navy">{current.title}</h3>
                {current.description && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{current.description}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => setOpen((open! - 1 + visible.length) % visible.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-teal hover:text-teal"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => setOpen((open! + 1) % visible.length)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy transition hover:border-teal hover:text-teal"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
