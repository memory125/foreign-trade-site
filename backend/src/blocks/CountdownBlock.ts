import type { Block } from 'payload'

export const CountdownBlock: Block = {
  slug: 'countdown',
  labels: { singular: 'Countdown banner', plural: 'Countdown banners' },
  fields: [
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text', required: true },
    { name: 'subtitleEn', type: 'text' },
    { name: 'subtitleZh', type: 'text' },
    {
      name: 'date',
      type: 'text',
      required: true,
      admin: { description: 'ISO date, e.g. 2027-01-01T00:00:00Z' },
    },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text', defaultValue: '/contact' },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}
