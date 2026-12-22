'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

export function ScrollReveal({
  images,
  columns,
}: {
  images: string[]
  columns: string
}) {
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
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        'grid grid-cols-1 gap-5',
        columns === '2' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={cn(
            'product-frame aspect-[4/3] transition-all duration-700 ease-out',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0',
          )}
          style={{ transitionDelay: `${index * 120}ms` }}
        >
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="" className="h-full w-full" loading="lazy" />
          ) : null}
        </div>
      ))}
    </div>
  )
}
