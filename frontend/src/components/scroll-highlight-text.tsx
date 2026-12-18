'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

function tokenize(text: string): { words: string[]; cjk: boolean } {
  const cjk = /[\u3400-\u9fff]/.test(text)
  if (cjk) {
    return { words: Array.from(text.replace(/\s+/g, '')), cjk: true }
  }
  return { words: text.split(/\s+/).filter(Boolean), cjk: false }
}

export function ScrollHighlightText({
  label,
  text,
  theme = 'light',
}: {
  label: string
  text: string
  theme?: 'light' | 'dark'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const { words, cjk } = useMemo(() => tokenize(text), [text])
  const dark = theme === 'dark'

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const start = vh * 0.82
      const end = vh * 0.38
      const span = rect.height + (start - end)
      const next = span > 0 ? (start - rect.top) / span : 0
      setProgress(Math.max(0, Math.min(1, next)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [text])

  const active = progress * words.length

  return (
    <section className={cn('section-pad relative overflow-hidden', dark ? 'bg-navy text-white' : 'bg-white')}>
      {dark && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
          <div
            className="pointer-events-none absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-teal/20 blur-[130px]"
            aria-hidden
          />
        </>
      )}
      <div className="container-shell relative">
        <div ref={ref} className="mx-auto max-w-4xl">
          {label && (
            <div className="mb-8 flex items-center gap-2">
              <span className="h-px w-7 bg-teal" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{label}</span>
            </div>
          )}
          <p
            className={cn(
              'font-bold tracking-tight text-pretty',
              cjk
                ? 'text-[1.6rem] leading-[1.6] sm:text-3xl sm:leading-[1.6] lg:text-[2.4rem] lg:leading-[1.55]'
                : 'text-2xl leading-[1.35] sm:text-3xl sm:leading-[1.32] lg:text-[2.5rem] lg:leading-[1.28]',
            )}
          >
            {words.map((word, index) => {
              const lit = Math.max(0, Math.min(1, active - index))
              return (
                <span
                  key={index}
                  style={{ opacity: 0.16 + lit * 0.84 }}
                  className={dark ? 'text-white' : 'text-navy'}
                >
                  {word}
                  {!cjk && index < words.length - 1 ? ' ' : ''}
                </span>
              )
            })}
          </p>
        </div>
      </div>
    </section>
  )
}
