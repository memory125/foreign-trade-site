import type { Block } from 'payload'

export const StepsBlock: Block = {
  slug: 'steps',
  labels: { singular: 'Process steps', plural: 'Process steps' },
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
        { name: 'number', type: 'text' },
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text', required: true },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'check',
          options: [
            { label: 'Check', value: 'check' },
            { label: 'Search', value: 'search' },
            { label: 'Cog', value: 'cog' },
            { label: 'Truck', value: 'truck' },
            { label: 'Shield', value: 'shield' },
          ],
        },
      ],
    },
  ],
}
