'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'

export interface AccordionItem {
  id?: string
  title: string
  description: string
  image: string
}

export function ImageAccordion({ items }: { items: AccordionItem[] }) {
  const [active, setActive] = useState(0)

  return (
    <div className="flex h-[420px] w-full gap-3 overflow-hidden rounded-3xl sm:h-[500px]">
      {items.map((item, index) => (
        <button
          key={item.id || index}
          type="button"
          onClick={() => setActive(index)}
          className={cn(
            'product-frame relative h-full transition-all duration-500 ease-out',
            active === index ? 'flex-[3]' : 'flex-[1]',
          )}
        >
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.image} alt="" className="h-full w-full" />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-left sm:p-7">
            <span className={cn('block text-xs font-bold tracking-[0.2em] text-white/60', active !== index && 'sm:hidden')}>
              0{index + 1}
            </span>
            <h3 className="mt-1 text-lg font-bold text-white sm:text-2xl">{item.title}</h3>
            {active === index && item.description && (
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-200">{item.description}</p>
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
