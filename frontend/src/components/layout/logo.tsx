import Link from 'next/link'

export function Logo({ locale }: { locale: string }) {
  return (
    <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label="NovaTrade home">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal to-navy shadow-lg shadow-teal/20">
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-white" fill="none" aria-hidden="true">
          <path d="M6 24V8l10 11V8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 24l7-16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        </svg>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[17px] font-extrabold tracking-tight text-navy group-hover:text-teal transition-colors">
          NOVATRADE
        </span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Industrial Supply
        </span>
      </span>
    </Link>
  )
}
