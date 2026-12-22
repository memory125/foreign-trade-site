'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'

export interface ShowcaseSlide {
  id?: string
  category: string
  title: string
  description: string
  image: string
  href: string
}

export function HorizontalShowcase({
  items,
  hint,
  linkLabel,
}: {
  items: ShowcaseSlide[]
  hint: string
  linkLabel: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [shift, setShift] = useState(0)
  const [maxShift, setMaxShift] = useState(0)
  const [progress, setProgress] = useState(0)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const update = () => setPinned(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!pinned) {
      setShift(0)
      setProgress(0)
      return
    }
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setMaxShift(Math.max(0, track.scrollWidth - window.innerWidth + 48))
    }
    measure()
    window.addEventListener('resize', measure)
    const timer = window.setTimeout(measure, 600)
    return () => {
      window.removeEventListener('resize', measure)
      window.clearTimeout(timer)
    }
  }, [items.length, pinned])

  useEffect(() => {
    if (!pinned) return
    const el = wrapRef.current
    if (!el) return
    let frame = 0
    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const total = el.offsetHeight - window.innerHeight
        const next = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
        setProgress(next)
        setShift(next * maxShift)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [maxShift, pinned])

  const handleTrackScroll = () => {
    const track = trackRef.current
    if (!track || pinned) return
    const max = track.scrollWidth - track.clientWidth
    setProgress(max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0)
  }

  return (
    <div
      ref={wrapRef}
      className="relative"
      style={pinned ? { height: `${Math.max(160, items.length * 62 + 100)}vh` } : undefined}
    >
      <div
        className={
          pinned
            ? 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-10'
            : 'flex flex-col justify-center pb-16 pt-8 lg:pb-20 lg:pt-10'
        }
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className={
            pinned
              ? 'flex w-max items-stretch gap-5 px-6 will-change-transform sm:gap-6 lg:px-10'
              : 'flex w-full snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:gap-6 sm:px-8 [&::-webkit-scrollbar]:hidden'
          }
          style={pinned ? { transform: `translate3d(${-shift}px, 0, 0)` } : undefined}
        >
          {items.map((item, index) => (
            <article
              key={item.id || index}
              className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_30px_70px_-55px_rgba(11,26,46,0.6)] max-[359px]:w-[calc(100vw-56px)] sm:w-[360px] lg:w-[420px]"
            >
              <div className="product-frame relative aspect-[4/3] overflow-hidden bg-slate-100">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                ) : null}
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-navy backdrop-blur">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                {item.category && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal">
                    {item.category}
                  </span>
                )}
                <h3 className="mt-2 text-xl font-extrabold leading-snug text-navy">{item.title}</h3>
                {item.description && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                )}
                {item.href && (
                  <Link
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-navy transition-colors hover:text-teal"
                  >
                    {linkLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-4 px-5 sm:px-8 lg:mt-8 lg:px-10">
          <div className="h-1 w-full max-w-xs overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-teal transition-[width] duration-150 ease-out"
              style={{ width: `${8 + progress * 92}%` }}
            />
          </div>
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 sm:block">
            {hint}
          </span>
        </div>
      </div>
    </div>
  )
}
