import type { Block } from 'payload'

export const FeatureBlock: Block = {
  slug: 'features',
  labels: { singular: 'Feature grid', plural: 'Feature grids' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      fields: [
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
            { label: 'Shield', value: 'shield' },
            { label: 'Truck', value: 'truck' },
            { label: 'Cog', value: 'cog' },
            { label: 'Globe', value: 'globe' },
          ],
        },
      ],
    },
  ],
}
