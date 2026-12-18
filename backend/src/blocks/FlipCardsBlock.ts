import type { Block } from 'payload'

export const FlipCardsBlock: Block = {
  slug: 'flip-cards',
  labels: { singular: 'Flip cards', plural: 'Flip cards' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'columns',
      type: 'select',
      defaultValue: '3',
      options: [
        { label: '2 columns', value: '2' },
        { label: '3 columns', value: '3' },
        { label: '4 columns', value: '4' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text', required: true },
        { name: 'frontEn', type: 'text' },
        { name: 'frontZh', type: 'text' },
        { name: 'backEn', type: 'text' },
        { name: 'backZh', type: 'text' },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'check',
          options: [
            { label: 'Check', value: 'check' },
            { label: 'Shield', value: 'shield' },
            { label: 'Truck', value: 'truck' },
            { label: 'Cog', value: 'cog' },
            { label: 'Globe', value: 'globe' },
            { label: 'Chart', value: 'chart' },
            { label: 'Bolt', value: 'bolt' },
            { label: 'Sparkles', value: 'sparkles' },
            { label: 'Star', value: 'star' },
            { label: 'Search', value: 'search' },
          ],
        },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
