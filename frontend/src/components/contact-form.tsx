'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2, Send } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { submitInquiryAction } from '@/app/[locale]/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { pick, type Locale, type Product } from '@/lib/types'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm({
  locale,
  products,
  initialProduct,
}: {
  locale: Locale
  products: Product[]
  initialProduct?: string
}) {
  const t = useTranslations('contact')
  const [status, setStatus] = useState<Status>('idle')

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
      <div className="flex flex-col items-center justify-center rounded-2xl border border-teal/20 bg-teal-50/60 px-6 py-16 text-center">
        <CheckCircle2 className="h-14 w-14 text-teal" />
        <h3 className="mt-6 text-2xl font-extrabold text-navy">{t('successTitle')}</h3>
        <p className="mt-3 max-w-sm text-sm text-muted-foreground">{t('successDesc')}</p>
        <Button variant="outline" className="mt-7" onClick={() => setStatus('idle')}>
          {t('formTitle')}
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label={t('name')}>
          <Input name="name" required placeholder="John Smith" />
        </Field>
        <Field label={t('email')}>
          <Input name="email" type="email" required placeholder="john@company.com" />
        </Field>
        <Field label={t('company')}>
          <Input name="company" placeholder="Acme Industrial Ltd." />
        </Field>
        <Field label={t('country')}>
          <Input name="country" placeholder="Germany" />
        </Field>
        <Field label={t('phone')}>
          <Input name="phone" placeholder="+49 30 12345678" />
        </Field>
        <Field label={t('product')}>
          <Select name="product" defaultValue={initialProduct || undefined}>
            <SelectTrigger>
              <SelectValue placeholder="—" />
            </SelectTrigger>
            <SelectContent>
              {products.map((product) => (
                <SelectItem key={product.id} value={product.slug}>
                  {pick(product.name, locale)} · {product.sku}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label={t('subject')}>
        <Input name="subject" placeholder="Quotation request" />
      </Field>
      <Field label={t('message')}>
        <Textarea
          name="message"
          required
          rows={6}
          placeholder={locale === 'zh' ? '请描述您的需求、数量与目标价格…' : 'Tell us about quantity, specifications and target price...'}
        />
      </Field>

      {status === 'error' && (
        <p className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {t('errorDesc')}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === 'loading'} className="w-full sm:w-auto">
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {t('submitting')}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t('submit')}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-navy">{label}</span>
      {children}
    </label>
  )
}
