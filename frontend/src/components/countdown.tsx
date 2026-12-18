'use client'

import { useEffect, useState } from 'react'

function remaining(target: string) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown({ target }: { target: string }) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    setTime(remaining(target))
    const id = window.setInterval(() => setTime(remaining(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])

  const units = [
    { value: time.days, label: 'DAYS' },
    { value: time.hours, label: 'HRS' },
    { value: time.minutes, label: 'MIN' },
    { value: time.seconds, label: 'SEC' },
  ]

  return (
    <div className="flex gap-3 sm:gap-4">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex min-w-[72px] flex-col items-center rounded-2xl border border-white/15 bg-white/10 px-3 py-4 backdrop-blur sm:min-w-[96px] sm:px-5"
        >
          <span
            className="text-3xl font-black tabular-nums text-white sm:text-5xl"
            suppressHydrationWarning
          >
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[10px] font-bold tracking-[0.2em] text-teal sm:text-xs">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  )
}
