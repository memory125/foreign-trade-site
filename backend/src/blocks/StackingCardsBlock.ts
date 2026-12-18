import type { Block } from 'payload'

export const StackingCardsBlock: Block = {
  slug: 'stacking-cards',
  labels: { singular: 'Stacking cards', plural: 'Stacking cards' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'linkLabelEn', type: 'text', defaultValue: 'Read more' },
    { name: 'linkLabelZh', type: 'text', defaultValue: '了解更多' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'eyebrowEn', type: 'text' },
        { name: 'eyebrowZh', type: 'text' },
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text' },
        { name: 'descriptionEn', type: 'textarea' },
        { name: 'descriptionZh', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
