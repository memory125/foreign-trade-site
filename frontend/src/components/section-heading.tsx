import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <div className={cn('flex items-center gap-2', align === 'center' && 'justify-center')}>
        <span className="h-px w-7 bg-teal" />
        <span className={cn('text-xs font-bold uppercase tracking-[0.2em]', light ? 'text-teal' : 'text-teal')}>
          {label}
        </span>
      </div>
      <h2
        className={cn(
          'mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]',
          light ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-relaxed', light ? 'text-slate-300' : 'text-muted-foreground')}>
          {description}
        </p>
      )}
    </div>
  )
}
