'use client'

import { useEffect, useRef, useState } from 'react'

export interface ProgressItem {
  id?: string
  label: string
  value: number
  suffix: string
}

export function ProgressBars({ items }: { items: ProgressItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="space-y-6">
      {items.map((item, index) => (
        <div key={item.id || index}>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-navy">{item.label}</span>
            <span className="font-bold text-teal">
              {item.value}
              {item.suffix}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal to-accent transition-[width] duration-1000 ease-out"
              style={{ width: visible ? `${item.value}%` : '0%', transitionDelay: `${index * 120}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
