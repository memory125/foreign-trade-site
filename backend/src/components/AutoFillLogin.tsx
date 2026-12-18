'use client'

import { useEffect } from 'react'

const EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@novatrade.example'
const PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'Admin@123456'

// Enabled by default in local development; disabled in production builds unless
// NEXT_PUBLIC_ADMIN_AUTOFILL=true is explicitly set at build time.
const ENABLED =
  process.env.NEXT_PUBLIC_ADMIN_AUTOFILL !== undefined
    ? process.env.NEXT_PUBLIC_ADMIN_AUTOFILL === 'true'
    : process.env.NODE_ENV === 'development'

function setNativeValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
  if (setter) setter.call(input, value)
  else input.value = value
  input.dispatchEvent(new Event('input', { bubbles: true }))
  input.dispatchEvent(new Event('change', { bubbles: true }))
}

const INTERVAL_MS = 150
const HOLD_TICKS = 3 // values must survive ~450ms of re-renders before we stop trying

/**
 * Renders above Payload's login form and pre-fills the demo admin credentials,
 * so local development does not require typing them on every visit.
 */
export function AutoFillLogin() {
  useEffect(() => {
    if (!ENABLED) return
    let tries = 0
    let heldTicks = 0

    const fill = () => {
      const email = document.querySelector<HTMLInputElement>('input[name="email"], #field-email')
      const password = document.querySelector<HTMLInputElement>(
        'input[name="password"], #field-password',
      )
      if (!email || !password) return false

      // Respect credentials typed by the user or filled by a password manager.
      if (
        (email.value && email.value !== EMAIL) ||
        (password.value && password.value !== PASSWORD)
      ) {
        return true
      }

      // The login view is hydrated asynchronously; writes made too early are
      // reverted by React. Only stop once the values have held for a few ticks.
      if (email.value === EMAIL && password.value === PASSWORD) {
        heldTicks += 1
        return heldTicks >= HOLD_TICKS
      }

      heldTicks = 0
      setNativeValue(email, EMAIL)
      setNativeValue(password, PASSWORD)
      return false
    }

    if (fill()) return

    const timer = window.setInterval(() => {
      tries += 1
      if (fill() || tries >= 100) window.clearInterval(timer)
    }, INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [])

  return <span data-admin-autofill={ENABLED ? 'active' : 'disabled'} hidden />
}
