import { Quote, Star } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface MarqueeQuote {
  id?: string
  quote: string
  name: string
  role: string
  company: string
  avatar: string
  rating: number
}

function QuoteCard({ item }: { item: MarqueeQuote }) {
  return (
    <figure className="flex w-[300px] shrink-0 flex-col rounded-[1.5rem] border border-slate-200/80 bg-white p-6 shadow-[0_20px_50px_-45px_rgba(11,26,46,0.6)] sm:w-[360px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-0.5 text-amber-400">
          {Array.from({ length: Math.max(1, Math.min(5, item.rating || 5)) }).map((_, index) => (
            <Star key={index} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <Quote className="h-6 w-6 text-teal/20" />
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">“{item.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
        {item.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.avatar} alt="" loading="lazy" className="h-9 w-9 rounded-full object-cover" />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
            {item.name.slice(0, 1)}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-navy">{item.name}</p>
          {(item.role || item.company) && (
            <p className="truncate text-[11px] text-muted-foreground">
              {[item.role, item.company].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </figcaption>
    </figure>
  )
}

function MarqueeRow({ items, reverse, duration }: { items: MarqueeQuote[]; reverse: boolean; duration: number }) {
  if (items.length === 0) return null
  return (
    <div className="flex w-max gap-5 group-hover:[animation-play-state:paused] animate-marquee" style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[...items, ...items].map((item, index) => (
        <QuoteCard key={`${item.id || item.name}-${index}`} item={item} />
      ))}
    </div>
  )
}

export function TestimonialMarquee({ items }: { items: MarqueeQuote[] }) {
  const top = items.filter((_, index) => index % 2 === 0)
  const bottom = items.filter((_, index) => index % 2 === 1)

  return (
    <div
      className={cn('group relative space-y-5 overflow-hidden py-2')}
      style={{ maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)' }}
    >
      <MarqueeRow items={top} reverse={false} duration={52} />
      <MarqueeRow items={bottom.length > 0 ? bottom : top} reverse duration={64} />
    </div>
  )
}
