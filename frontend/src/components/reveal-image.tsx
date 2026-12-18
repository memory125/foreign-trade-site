'use client'

import { useEffect, useRef, useState } from 'react'

export interface RevealImageData {
  image: string
  eyebrow: string
  title: string
  description: string
}

export function RevealImage({ image, eyebrow, title, description }: RevealImageData) {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReduce(true)
      return
    }
    const el = sectionRef.current
    if (!el) return
    const update = () => {
      const total = el.offsetHeight - window.innerHeight
      if (total <= 0) return
      const next = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / total))
      setProgress((prev) => (Math.abs(prev - next) < 0.0008 ? prev : next))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [reduce])

  const overlay = (
    <div className="relative mx-auto w-full max-w-6xl">
      {eyebrow && (
        <div className="flex items-center gap-2">
          <span className="h-px w-7 bg-teal" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{eyebrow}</span>
        </div>
      )}
      {title && (
        <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h2>
      )}
      {description && (
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">{description}</p>
      )}
    </div>
  )

  if (reduce) {
    return (
      <section className="relative flex h-[70vh] min-h-[440px] items-end overflow-hidden bg-navy">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-transparent" />
        <div className="relative w-full px-6 pb-12 sm:px-12 lg:px-20 lg:pb-16">{overlay}</div>
      </section>
    )
  }

  const p = progress
  const eased = p * p * (3 - 2 * p)
  const width = 64 + 36 * eased
  const height = 62 + 38 * eased
  const radius = 2.5 * (1 - eased)
  const scale = 1.22 - 0.22 * eased
  const textOpacity = Math.max(0, Math.min(1, (eased - 0.32) / 0.42))
  const shade = 0.35 + 0.65 * eased

  return (
    <section ref={sectionRef} className="relative bg-white" style={{ height: '215vh' }}>
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-white">
        <div
          className="relative overflow-hidden bg-slate-900 will-change-[width,height]"
          style={{ width: `${width}%`, height: `${height}%`, borderRadius: `${radius}rem` }}
        >
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover will-change-transform"
              style={{ transform: `scale(${scale}) translate3d(0, ${(p - 0.5) * -40}px, 0)` }}
            />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent"
            style={{ opacity: shade }}
            aria-hidden
          />
          <div
            className="absolute inset-0 flex items-end px-6 pb-8 sm:px-12 sm:pb-12 lg:px-20 lg:pb-16"
            style={{ opacity: textOpacity, transform: `translate3d(0, ${(1 - textOpacity) * 26}px, 0)` }}
          >
            {overlay}
          </div>
        </div>
      </div>
    </section>
  )
}
