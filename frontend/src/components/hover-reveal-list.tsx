'use client'

import { useRef, useState, type MouseEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export interface RevealListItem {
  id?: string
  title: string
  category: string
  year: string
  image: string
  href: string
}

export function HoverRevealList({ items }: { items: RevealListItem[] }) {
  const previewRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)

  const position = (x: number, y: number) => {
    const el = previewRef.current
    if (!el) return
    el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
  }

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    position(event.clientX, event.clientY)
  }

  return (
    <div className="relative" onMouseMove={handleMove} onMouseLeave={() => setActive(null)}>
      <div
        ref={previewRef}
        aria-hidden
        className={cn(
          'pointer-events-none fixed left-0 top-0 z-40 hidden h-56 w-72 overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(11,26,46,0.6)] transition-opacity duration-300 lg:block',
          active === null ? 'opacity-0' : 'opacity-100',
        )}
      >
        {active !== null && items[active]?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={items[active].image} alt="" className="h-full w-full object-cover" />
        ) : null}
      </div>

      <ul className="border-t border-slate-200">
        {items.map((item, index) => (
          <li key={item.id || index}>
            <Link
              href={item.href || '/'}
              onMouseEnter={(event) => {
                setActive(index)
                position(event.clientX, event.clientY)
              }}
              className="group grid grid-cols-1 items-center gap-4 border-b border-slate-200 py-6 transition-colors sm:grid-cols-[1fr_auto] sm:py-7"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="text-xs font-black tracking-wider text-slate-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-navy transition-colors duration-300 group-hover:text-teal sm:text-3xl">
                    {item.title}
                  </h3>
                  {(item.category || item.year) && (
                    <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                      {[item.category, item.year].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="block h-16 w-24 overflow-hidden rounded-xl bg-slate-100 lg:hidden">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  ) : null}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-navy transition-all duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
