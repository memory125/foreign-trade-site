import type { Block } from 'payload'

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'CTA banner', plural: 'CTA banners' },
  fields: [
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text', required: true },
    { name: 'descriptionEn', type: 'text' },
    { name: 'descriptionZh', type: 'text' },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text', defaultValue: '/contact' },
  ],
}
