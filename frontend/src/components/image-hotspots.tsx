'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface HotspotItem {
  id?: string
  x: number
  y: number
  label: string
  description: string
}

export function ImageHotspots({ image, items }: { image: string; items: HotspotItem[] }) {
  const [active, setActive] = useState<number | null>(null)

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-navy">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="Product details" className="h-full w-full object-cover" />
      ) : null}
      {items.map((item, index) => (
        <div
          key={item.id || index}
          className="absolute"
          style={{ left: `${item.x}%`, top: `${item.y}%` }}
        >
          <button
            type="button"
            aria-label={item.label}
            onClick={() => setActive(active === index ? null : index)}
            className="relative -translate-x-1/2 -translate-y-1/2"
          >
            <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-teal/40" />
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-teal text-white shadow-lg">
              <Plus className="h-4 w-4" />
            </span>
          </button>
          {active === index && (
            <div
              className={cn(
                'absolute bottom-full left-1/2 z-20 mb-4 w-56 -translate-x-1/2 rounded-2xl border border-white/10 bg-navy/95 p-4 text-left text-white shadow-2xl backdrop-blur',
              )}
            >
              <p className="text-sm font-bold">{item.label}</p>
              {item.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.description}</p>
              )}
              <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-navy/95" />
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
