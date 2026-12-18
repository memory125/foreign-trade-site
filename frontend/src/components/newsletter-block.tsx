'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2, Mail } from 'lucide-react'

import { submitInquiryAction } from '@/app/[locale]/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function NewsletterBlock({
  placeholder,
  buttonLabel,
  success,
}: {
  placeholder: string
  buttonLabel: string
  success: string
}) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('loading')
    const ok = await submitInquiryAction({
      name: 'Newsletter subscriber',
      email,
      subject: 'Newsletter subscription',
      message: `Please subscribe ${email} to product updates.`,
    })
    setStatus(ok ? 'done' : 'error')
    if (ok) setEmail('')
  }

  if (status === 'done') {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-teal/15 px-5 py-4 text-sm font-semibold text-teal">
        <CheckCircle2 className="h-5 w-5" />
        {success}
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={placeholder}
          className="border-white/15 bg-white/10 pl-10 text-white placeholder:text-slate-400 focus-visible:border-teal"
        />
      </div>
      <Button type="submit" disabled={status === 'loading'} size="lg" className="shrink-0 bg-teal text-white">
        {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
        {buttonLabel}
      </Button>
    </form>
  )
}
