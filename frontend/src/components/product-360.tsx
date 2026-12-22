'use client'

import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

import { cn } from '@/lib/utils'

export function Product360({ images, hint }: { images: string[]; hint: string }) {
  const [frame, setFrame] = useState(0)
  const drag = useRef<{ x: number; frame: number } | null>(null)
  const total = images.length

  if (total === 0) return null

  const rotate = (delta: number) => setFrame((value) => (value + delta + total) % total)

  return (
    <div>
      <div
        className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/10"
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, frame }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!drag.current) return
          const delta = Math.round((event.clientX - drag.current.x) / 40)
          setFrame((drag.current.frame - delta + total * 10) % total)
        }}
        onPointerUp={() => {
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
      >
        {images[frame] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={images[frame]} alt={`Product view ${frame + 1}`} className="h-full w-full object-cover" draggable={false} />
        ) : null}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-navy/70 to-transparent p-4">
          <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            {frame + 1} / {total}
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
            <RotateCcw className="h-3.5 w-3.5" />
            {hint}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={Math.max(0, total - 1)}
          value={frame}
          onChange={(event) => setFrame(Number(event.target.value))}
          aria-label="Rotate product"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-teal"
        />
        <div className="flex">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`View ${index + 1}`}
              onClick={() => setFrame(index)}
              className="flex h-6 w-5 items-center justify-center"
            >
              <span
                className={cn(
                  'block h-2 rounded-full transition-all',
                  frame === index ? 'w-5 bg-teal' : 'w-2 bg-slate-300 hover:bg-slate-400',
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
