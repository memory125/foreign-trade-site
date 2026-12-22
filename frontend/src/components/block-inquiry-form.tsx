'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2, Send } from 'lucide-react'

import { submitInquiryAction } from '@/app/[locale]/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export interface InquiryLabels {
  submitLabel: string
  nameLabel: string
  emailLabel: string
  messageLabel: string
  successTitle: string
  successText: string
  errorText: string
}

export function BlockInquiryForm({ labels }: { labels: InquiryLabels }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('loading')
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = Object.fromEntries(
      Array.from(data.entries()).map(([key, value]) => [key, String(value)]),
    )
    const ok = await submitInquiryAction(payload)
    setStatus(ok ? 'success' : 'error')
    if (ok) form.reset()
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-teal/20 bg-teal-50/60 px-6 py-16 text-center">
        <CheckCircle2 className="h-12 w-12 text-teal" />
        <h3 className="mt-5 text-xl font-extrabold text-navy">{labels.successTitle}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{labels.successText}</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          {labels.submitLabel}
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy">{labels.nameLabel} *</span>
          <Input name="name" required placeholder="John Smith" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy">{labels.emailLabel} *</span>
          <Input name="email" type="email" required placeholder="john@company.com" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy">Company</span>
          <Input name="company" placeholder="Acme Industrial Ltd." />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-navy">Country</span>
          <Input name="country" placeholder="Germany" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy">{labels.messageLabel} *</span>
        <Textarea name="message" required rows={5} placeholder="Tell us what you need..." />
      </label>
      {status === 'error' && (
        <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{labels.errorText}</p>
      )}
      <Button type="submit" size="lg" disabled={status === 'loading'} className="w-full sm:w-auto">
        {status === 'loading' ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        {labels.submitLabel}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  )
}
