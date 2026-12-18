import type { Block } from 'payload'

export const SpotlightCardsBlock: Block = {
  slug: 'spotlight-cards',
  labels: { singular: 'Spotlight cards', plural: 'Spotlight cards' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text', required: true },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'sparkles',
          options: [
            { label: 'Sparkles', value: 'sparkles' },
            { label: 'Shield', value: 'shield' },
            { label: 'Globe', value: 'globe' },
            { label: 'Bolt', value: 'bolt' },
          ],
        },
      ],
    },
  ],
}
