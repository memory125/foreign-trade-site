'use client'

import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'

import { Input } from '@/components/ui/input'

export interface FaqSearchItem {
  id?: string
  question: string
  answer: string
  category: string
}

export function FaqSearch({
  items,
  placeholder,
  empty,
}: {
  items: FaqSearchItem[]
  placeholder: string
  empty: string
}) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<number | null>(0)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) =>
      `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(needle),
    )
  }, [items, query])

  return (
    <div>
      <div className="relative max-w-lg">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          className="h-12 pl-11"
        />
      </div>

      <div className="mt-8 space-y-3">
        {filtered.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center text-sm text-muted-foreground">
            {empty}
          </p>
        ) : (
          filtered.map((item, index) => (
            <details
              key={item.id || index}
              open={open === index}
              onToggle={(event) => {
                if ((event.currentTarget as HTMLDetailsElement).open) setOpen(index)
              }}
              className="group rounded-xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm transition hover:border-teal/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-navy marker:hidden">
                <span className="flex items-center gap-3">
                  {item.category && (
                    <span className="rounded-full bg-teal/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal">
                      {item.category}
                    </span>
                  )}
                  {item.question}
                </span>
                <Plus className="h-4 w-4 shrink-0 text-teal transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))
        )}
      </div>
    </div>
  )
}
