'use client'

import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface TogglePlan {
  id?: string
  name: string
  monthlyPrice: string
  yearlyPrice: string
  description: string
  features: string[]
  featured: boolean
  buttonLabel: string
}

export function PricingToggle({
  plans,
  labels,
}: {
  plans: TogglePlan[]
  labels: { monthly: string; yearly: string; save: string; popular: string; monthSuffix: string; yearSuffix: string }
}) {
  const [yearly, setYearly] = useState(true)

  return (
    <div>
      <div className="flex justify-center">
        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={cn(
              'rounded-full px-5 py-2 text-sm font-semibold transition',
              !yearly ? 'bg-navy text-white' : 'text-slate-500 hover:text-navy',
            )}
          >
            {labels.monthly}
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={cn(
              'flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition',
              yearly ? 'bg-navy text-white' : 'text-slate-500 hover:text-navy',
            )}
          >
            {labels.yearly}
            <span className={cn('rounded-full px-2 py-0.5 text-[10px]', yearly ? 'bg-teal text-white' : 'bg-teal/10 text-teal')}>
              {labels.save}
            </span>
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center">
        {plans.map((plan, index) => (
          <div
            key={plan.id || index}
            className={cn(
              'relative rounded-3xl border p-6 transition-all duration-300 lg:p-8',
              plan.featured
                ? 'border-teal bg-navy text-white shadow-2xl shadow-navy/20 lg:-translate-y-4'
                : 'border-slate-200/80 bg-white hover:border-teal/40 hover:shadow-xl',
            )}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-4 py-1 text-xs font-bold text-white">
                {labels.popular}
              </span>
            )}
            <h3 className={cn('text-lg font-bold', plan.featured ? 'text-white' : 'text-navy')}>{plan.name}</h3>
            <p className={cn('mt-2 text-sm', plan.featured ? 'text-slate-300' : 'text-muted-foreground')}>
              {plan.description}
            </p>
            <div className="mt-7 flex items-end gap-1">
              <span className={cn('text-4xl font-black', plan.featured ? 'text-white' : 'text-navy')}>
                {yearly ? plan.yearlyPrice : plan.monthlyPrice}
              </span>
              <span className={cn('mb-1 text-xs', plan.featured ? 'text-slate-300' : 'text-muted-foreground')}>
                /{yearly ? labels.yearSuffix : labels.monthSuffix}
              </span>
            </div>
            <div className={cn('my-6 h-px', plan.featured ? 'bg-white/15' : 'bg-slate-100')} />
            <ul className="space-y-3">
              {plan.features.map((feature, i) => (
                <li key={i} className={cn('flex items-start gap-2.5 text-sm', plan.featured ? 'text-slate-200' : 'text-slate-700')}>
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  {feature}
                </li>
              ))}
            </ul>
            <Button asChild className={cn('mt-8 w-full', plan.featured ? 'bg-teal text-white' : 'bg-navy text-white')}>
              <Link href="/contact">
                {plan.buttonLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
