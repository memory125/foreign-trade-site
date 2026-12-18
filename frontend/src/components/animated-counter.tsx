'use client'

import { useEffect, useRef, useState } from 'react'

export interface CounterItem {
  id?: string
  value: number
  suffix: string
  label: string
}

export function AnimatedCounters({ items }: { items: CounterItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const value = Math.min(1, (now - start) / 1600)
          setProgress(1 - Math.pow(1 - value, 3))
          if (value < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="grid grid-cols-2 gap-8 lg:grid-cols-4">
      {items.map((item, index) => (
        <div key={item.id || index} className="text-center">
          <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            {Math.round(item.value * progress)}
            <span className="text-teal">{item.suffix}</span>
          </p>
          <p className="mt-2 text-sm font-medium text-teal-100">{item.label}</p>
        </div>
      ))}
    </div>
  )
}
