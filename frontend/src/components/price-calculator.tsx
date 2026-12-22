'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, Calculator as CalculatorIcon } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export interface CalculatorProduct {
  id?: string
  name: string
  price: number
}

export function PriceCalculator({
  products,
  currency,
  tiers,
  note,
  labels,
}: {
  products: CalculatorProduct[]
  currency: string
  tiers: { minQty: number; discount: number }[]
  note: string
  labels: {
    product: string
    quantity: string
    subtotal: string
    discount: string
    total: string
    button: string
  }
}) {
  const [selected, setSelected] = useState('0')
  const [quantity, setQuantity] = useState(100)
  const product = products[Number(selected)] || products[0]

  const result = useMemo(() => {
    const qty = Math.max(1, quantity)
    const subtotal = (product?.price || 0) * qty
    const discount = tiers
      .filter((tier) => qty >= tier.minQty)
      .reduce((best, tier) => Math.max(best, tier.discount), 0)
    return { subtotal, discount, total: subtotal * (1 - discount / 100) }
  }, [product, quantity, tiers])

  const format = (value: number) =>
    `${currency}${value.toLocaleString(undefined, { maximumFractionDigits: 2 })}`

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-navy/5 sm:p-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
          <CalculatorIcon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-navy">{labels.product}</p>
          <p className="text-xs text-muted-foreground">{note}</p>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {labels.product}
          </span>
          <Select value={selected} onValueChange={setSelected}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {products.map((item, i) => (
                <SelectItem key={item.id || i} value={String(i)}>
                  {item.name} · {currency}{item.price}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <label className="block">
          <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {labels.quantity}
          </span>
          <Input
            type="number"
            min={1}
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value) || 1)}
          />
        </label>
      </div>

      <div className="mt-7 space-y-3 rounded-2xl bg-slate-50 p-5 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>{labels.subtotal}</span>
          <span className="font-semibold text-navy">{format(result.subtotal)}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>{labels.discount}</span>
          <span className="font-semibold text-teal">−{result.discount}%</span>
        </div>
        <div className="h-px bg-slate-200" />
        <div className="flex items-end justify-between">
          <span className="font-bold text-navy">{labels.total}</span>
          <span className="text-3xl font-black text-navy">{format(result.total)}</span>
        </div>
      </div>

      <Button asChild size="lg" className="mt-6 w-full">
        <Link href="/contact?product=">
          {labels.button}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  )
}
