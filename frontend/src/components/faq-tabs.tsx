'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface FaqGroup {
  id?: string
  name: string
  items: { id?: string; question: string; answer: string }[]
}

export function FaqTabs({ groups }: { groups: FaqGroup[] }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(0)
  if (groups.length === 0) return null
  const group = groups[active]

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {groups.map((item, index) => (
          <button
            key={item.id || index}
            type="button"
            onClick={() => {
              setActive(index)
              setOpen(0)
            }}
            className={cn(
              'rounded-full border px-5 py-2.5 text-sm font-semibold transition',
              active === index
                ? 'border-teal bg-teal text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-teal/50 hover:text-teal',
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        {group.items.map((item, index) => (
          <details
            key={item.id || index}
            open={open === index}
            onToggle={(event) => {
              if ((event.currentTarget as HTMLDetailsElement).open) setOpen(index)
            }}
            className="group rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm transition hover:border-teal/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy marker:hidden">
              {item.question}
              <Plus className="h-4 w-4 shrink-0 text-teal transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
