'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2 } from 'lucide-react'

import { submitInquiryAction } from '@/app/[locale]/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export interface WizardProduct {
  id?: string
  name: string
}

export function QuoteWizard({
  products,
  steps,
  submitLabel,
  success,
}: {
  products: WizardProduct[]
  steps: [string, string, string]
  submitLabel: string
  success: string
}) {
  const [step, setStep] = useState(0)
  const [product, setProduct] = useState(0)
  const [quantity, setQuantity] = useState(100)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  if (status === 'done') {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-teal/20 bg-teal-50/60 px-6 py-16 text-center">
        <CheckCircle2 className="h-12 w-12 text-teal" />
        <p className="mt-5 text-lg font-extrabold text-navy">{success}</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          {submitLabel}
        </Button>
      </div>
    )
  }

  async function finish() {
    setStatus('loading')
    const ok = await submitInquiryAction({
      name: name || 'Quote request',
      email,
      company,
      subject: 'Quote wizard request',
      product: products[product]?.name || '',
      message: `Quantity: ${quantity}. Product: ${products[product]?.name || ''}. Company: ${company}.`,
    })
    setStatus(ok ? 'done' : 'error')
  }

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-navy/5 sm:p-8">
      <div className="flex items-center gap-2">
        {steps.map((label, index) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition',
                index === step
                  ? 'bg-teal text-white'
                  : index < step
                    ? 'bg-teal/15 text-teal'
                    : 'bg-slate-100 text-slate-400',
              )}
            >
              {index < step ? <Check className="h-4 w-4" /> : index + 1}
            </div>
            <span className={cn('hidden text-xs font-semibold sm:block', index === step ? 'text-navy' : 'text-muted-foreground')}>
              {label}
            </span>
            {index < steps.length - 1 && <div className="h-px flex-1 bg-slate-200" />}
          </div>
        ))}
      </div>

      <div className="mt-8 min-h-[180px]">
        {step === 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {products.map((item, index) => (
              <button
                key={item.id || index}
                type="button"
                onClick={() => setProduct(index)}
                className={cn(
                  'flex items-center justify-between rounded-xl border px-4 py-4 text-left text-sm font-semibold transition',
                  product === index
                    ? 'border-teal bg-teal/5 text-teal'
                    : 'border-slate-200 text-slate-700 hover:border-teal/40',
                )}
              >
                {item.name}
                {product === index && <Check className="h-4 w-4" />}
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div>
            <label className="text-sm font-semibold text-navy">Quantity</label>
            <Input
              type="number"
              min={1}
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value) || 1)}
              className="mt-3 h-12 text-lg"
            />
            <p className="mt-3 text-xs text-muted-foreground">
              {products[product]?.name} · {quantity} units
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" required />
            <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Work email" required />
            <Input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Company" className="sm:col-span-2" />
          </div>
        )}
      </div>

      {status === 'error' && <p className="mt-4 text-sm text-destructive">Something went wrong. Please try again.</p>}

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={() => setStep((value) => value + 1)}>
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={finish} disabled={status === 'loading' || !email}>
            {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            {submitLabel}
          </Button>
        )}
      </div>
    </div>
  )
}
