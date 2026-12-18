'use server'

import { submitInquiry } from '@/lib/payload'

export async function submitInquiryAction(data: Record<string, string>): Promise<boolean> {
  try {
    return await submitInquiry(data)
  } catch {
    return false
  }
}
