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
    <div className="flex flex-col gap-3 lg:h-[500px] lg:flex-row lg:overflow-hidden lg:rounded-3xl">
      {items.map((item, index) => {
        const isActive = active === index
        return (
          <button
            key={item.id || index}
            type="button"
            onClick={() => setActive(index)}
            aria-expanded={isActive}
            className={cn(
              'product-frame relative w-full overflow-hidden rounded-3xl text-left transition-all duration-500 ease-out lg:h-full lg:rounded-none',
              isActive ? 'h-[340px] lg:flex-[3]' : 'h-[72px] lg:flex-[1]',
            )}
          >
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.image} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="absolute inset-0 bg-gradient-to-br from-navy to-teal" aria-hidden />
            )}
            <span
              className={cn(
                'absolute inset-0 bg-gradient-to-t',
                isActive
                  ? 'from-navy/85 via-navy/10 to-transparent'
                  : 'from-navy/90 via-navy/50 to-navy/30 lg:via-navy/10 lg:to-transparent',
              )}
              aria-hidden
            />
            <span className="absolute inset-x-0 bottom-0 block p-4 text-left lg:p-5 xl:p-7">
              <span
                className={cn(
                  'block text-[10px] font-bold tracking-[0.2em] text-white/60 lg:text-xs',
                  !isActive && 'lg:hidden',
                )}
              >
                0{index + 1}
              </span>
              <span
                className={cn(
                  'mt-0.5 block font-bold text-white lg:mt-1',
                  isActive ? 'text-xl lg:text-xl xl:text-2xl' : 'text-base lg:text-lg xl:text-2xl',
                )}
              >
                {item.title}
              </span>
              {isActive && item.description && (
                <span className="mt-2 block max-w-sm text-sm leading-relaxed text-slate-200">
                  {item.description}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
