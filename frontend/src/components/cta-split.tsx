import { ArrowRight, Check } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CtaSplit({
  eyebrow,
  heading,
  description,
  bullets,
  image,
  primary,
  secondary,
  theme,
  imageSide,
}: {
  eyebrow: string
  heading: string
  description: string
  bullets: string[]
  image: string
  primary: { label: string; href: string }
  secondary?: { label: string; href: string }
  theme: 'dark' | 'light'
  imageSide: 'left' | 'right'
}) {
  const dark = theme === 'dark'

  return (
    <section className={cn('relative overflow-hidden', dark ? 'bg-navy text-white' : 'bg-slate-50')}>
      {dark && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
          <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-teal/20 blur-[120px]" />
        </>
      )}
      <div className="container-shell relative py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={cn(imageSide === 'right' ? 'lg:order-1' : 'lg:order-2')}>
            {eyebrow && (
              <div className={cn('flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]', dark ? 'text-teal' : 'text-teal')}>
                <span className="h-px w-7 bg-teal" />
                {eyebrow}
              </div>
            )}
            <h2 className={cn('mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl', dark ? 'text-white' : 'text-navy')}>
              {heading}
            </h2>
            {description && (
              <p className={cn('mt-5 max-w-xl text-base leading-relaxed', dark ? 'text-slate-300' : 'text-muted-foreground')}>
                {description}
              </p>
            )}
            {bullets.length > 0 && (
              <ul className="mt-7 space-y-3">
                {bullets.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className={cn('mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full', dark ? 'bg-teal/20 text-teal' : 'bg-teal/10 text-teal')}>
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className={cn('text-sm leading-relaxed', dark ? 'text-slate-200' : 'text-slate-700')}>
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-teal text-white">
                <Link href={primary.href || '/contact'}>
                  {primary.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              {secondary?.label && secondary?.href && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className={cn(
                    dark
                      ? 'border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white'
                      : 'border-slate-300 bg-transparent text-navy hover:bg-white',
                  )}
                >
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              )}
            </div>
          </div>

          <div className={cn(imageSide === 'right' ? 'lg:order-2' : 'lg:order-1')}>
            <div className="relative">
              <div className={cn('absolute -inset-3 rounded-[2rem] border', dark ? 'border-white/10' : 'border-slate-200')} />
              <div className="product-frame relative aspect-[4/3]">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-navy text-6xl font-black text-white/10">
                    {heading.slice(0, 1)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
