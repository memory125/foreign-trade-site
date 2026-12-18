'use client'

import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

export function BeforeAfter({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: string
  after: string
  beforeLabel: string
  afterLabel: string
}) {
  const [position, setPosition] = useState(50)

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-navy shadow-xl shadow-navy/10">
      {before ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={before} alt="Before" className="absolute inset-0 h-full w-full object-cover" />
      ) : null}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {after ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={after} alt="After" className="h-full w-full object-cover" />
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-lg">
            <MoveHorizontal className="h-5 w-5" />
          </span>
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-navy/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          {beforeLabel}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-teal/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
          {afterLabel}
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label="Drag to compare"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  )
}
