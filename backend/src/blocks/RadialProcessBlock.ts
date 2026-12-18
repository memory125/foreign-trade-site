import type { Block } from 'payload'

export const RadialProcessBlock: Block = {
  slug: 'radial-process',
  labels: { singular: 'Process wheel', plural: 'Process wheels' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'centerLabelEn', type: 'text' },
    { name: 'centerLabelZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text' },
        { name: 'descriptionEn', type: 'textarea' },
        { name: 'descriptionZh', type: 'textarea' },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'check',
          options: [
            { label: 'Check', value: 'check' },
            { label: 'Search', value: 'search' },
            { label: 'File', value: 'file' },
            { label: 'Sparkles', value: 'sparkles' },
            { label: 'Shield', value: 'shield' },
            { label: 'Cog', value: 'cog' },
            { label: 'Truck', value: 'truck' },
            { label: 'Globe', value: 'globe' },
          ],
        },
      ],
    },
  ],
}
