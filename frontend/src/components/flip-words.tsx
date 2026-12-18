'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface FlipWordsData {
  label: string
  prefix: string
  words: string[]
  suffix: string
  description: string
  button?: { label: string; href: string }
  theme?: 'dark' | 'light'
}

export function FlipWords({
  label,
  prefix,
  words,
  suffix,
  description,
  button,
  theme = 'dark',
}: FlipWordsData) {
  const dark = theme === 'dark'
  const [state, setState] = useState({ index: 0, prev: -1, tick: 0 })

  useEffect(() => {
    if (words.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      setState((current) => ({
        index: (current.index + 1) % words.length,
        prev: current.index,
        tick: current.tick + 1,
      }))
    }, 2800)
    return () => window.clearInterval(id)
  }, [words.length])

  const cjk = /[\u3400-\u9fff]/.test(prefix + suffix + words.join(''))
  const gap = cjk ? '' : ' '
  const activeWord = words[state.index] ?? ''

  return (
    <section className={cn('relative overflow-hidden', dark ? 'bg-navy text-white' : 'bg-slate-50')}>
      {dark ? (
        <>
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
          <div
            className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-teal/20 blur-[130px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-40 left-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-[120px]"
            aria-hidden
          />
        </>
      ) : (
        <div
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-teal/10 blur-[110px]"
          aria-hidden
        />
      )}

      <div className="container-shell relative py-20 lg:py-28">
        <div className="max-w-4xl">
          {label && (
            <div className="flex items-center gap-2">
              <span className="h-px w-7 bg-teal" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{label}</span>
            </div>
          )}

          <h2
            className={cn(
              'mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-[4rem] lg:leading-[1.08]',
              dark ? 'text-white' : 'text-navy',
            )}
          >
            {prefix && (
              <span>
                {prefix}
                {gap}
              </span>
            )}
            <span className="relative inline-block align-baseline">
              {state.prev >= 0 && words[state.prev] && (
                <span
                  key={`out-${state.tick}`}
                  aria-hidden
                  className="flip-word-out pointer-events-none absolute left-0 top-0 whitespace-nowrap text-gradient"
                >
                  {words[state.prev]}
                </span>
              )}
              <span
                key={`in-${state.tick}`}
                className="flip-word-in inline-block whitespace-nowrap text-gradient"
              >
                {activeWord}
              </span>
            </span>
            {suffix && (
              <span>
                {gap}
                {suffix}
              </span>
            )}
          </h2>

          {description && (
            <p
              className={cn(
                'mt-6 max-w-2xl text-base leading-relaxed sm:text-lg',
                dark ? 'text-slate-300' : 'text-slate-600',
              )}
            >
              {description}
            </p>
          )}

          {button?.label && button?.href && (
            <Button asChild size="lg" className="mt-9 rounded-full px-7">
              <Link href={button.href}>
                {button.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
