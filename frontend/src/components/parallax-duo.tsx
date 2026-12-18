'use client'

import { useEffect, useRef, useState } from 'react'

export interface ParallaxImage {
  id?: string
  image: string
  caption: string
  column: 'left' | 'right'
}

export function ParallaxDuo({ items }: { items: ParallaxImage[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    let frame = 0
    let shown = false
    const update = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const viewport = window.innerHeight
        if (rect.bottom < 0 || rect.top > viewport) {
          if (shown) {
            shown = false
            setAnimate(false)
          }
          return
        }
        if (!shown) {
          shown = true
          setAnimate(true)
        }
        const center = rect.top + rect.height / 2
        const raw = (viewport / 2 - center) / (viewport / 2 + rect.height / 2)
        setOffset(Math.max(-1, Math.min(1, raw)))
      })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.cancelAnimationFrame(frame)
    }
  }, [items.length])

  const left = items.filter((item) => item.column !== 'right')
  const right = items.filter((item) => item.column === 'right')

  const renderColumn = (column: ParallaxImage[], direction: 1 | -1, pad: boolean) => (
    <div className={pad ? 'pt-10 sm:pt-20' : ''}>
      <div
        className={animate ? 'transition-transform duration-300 ease-out will-change-transform' : 'will-change-transform'}
        style={animate ? { transform: `translate3d(0, ${offset * direction * 46}px, 0)` } : undefined}
      >
        <div className="space-y-5">
          {column.map((item, index) => (
            <figure
              key={item.id || index}
              className={`product-frame relative overflow-hidden rounded-[1.5rem] bg-slate-100 ${
                index % 2 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'
              }`}
            >
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt={item.caption} loading="lazy" className="h-full w-full object-cover" />
              ) : null}
              {item.caption && (
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-5 text-xs font-bold tracking-wide text-white">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div ref={ref} className="grid grid-cols-2 gap-4 sm:gap-6">
      {renderColumn(left, -1, false)}
      {renderColumn(right, 1, true)}
    </div>
  )
}
