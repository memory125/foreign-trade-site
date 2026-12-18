import type { Block } from 'payload'

export const CookieConsentBlock: Block = {
  slug: 'cookie-consent',
  labels: { singular: 'Cookie consent', plural: 'Cookie consent bars' },
  fields: [
    { name: 'titleEn', type: 'text' },
    { name: 'titleZh', type: 'text' },
    { name: 'textEn', type: 'text', required: true },
    { name: 'textZh', type: 'text', required: true },
    { name: 'acceptLabelEn', type: 'text', defaultValue: 'Accept all' },
    { name: 'acceptLabelZh', type: 'text', defaultValue: '全部接受' },
    { name: 'declineLabelEn', type: 'text', defaultValue: 'Decline' },
    { name: 'declineLabelZh', type: 'text', defaultValue: '拒绝' },
    { name: 'linkLabelEn', type: 'text' },
    { name: 'linkLabelZh', type: 'text' },
    { name: 'href', type: 'text' },
  ],
}
