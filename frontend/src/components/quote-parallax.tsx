import { Quote } from 'lucide-react'

export interface QuoteParallaxData {
  quote: string
  author: string
  role: string
  company: string
  avatar: string
  image: string
}

export function QuoteParallax({ quote, author, role, company, avatar, image }: QuoteParallaxData) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: image ? `url(${image})` : undefined }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-navy/85" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" aria-hidden />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center text-white lg:py-28">
        <Quote className="h-10 w-10 text-teal" />
        <blockquote className="mt-7 text-2xl font-bold leading-snug tracking-tight sm:text-3xl lg:text-[2.4rem] lg:leading-[1.25]">
          “{quote}”
        </blockquote>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt="" loading="lazy" className="h-12 w-12 rounded-full border-2 border-white/30 object-cover" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 text-sm font-black">
              {author.slice(0, 1)}
            </span>
          )}
          <div className="text-center sm:text-left">
            <p className="text-sm font-bold">{author}</p>
            {(role || company) && (
              <p className="text-xs text-slate-300">{[role, company].filter(Boolean).join(' · ')}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
