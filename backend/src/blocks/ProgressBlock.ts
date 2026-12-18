import type { Block } from 'payload'

export const ProgressBlock: Block = {
  slug: 'progress',
  labels: { singular: 'Progress bars', plural: 'Progress bars' },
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
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text', required: true },
        { name: 'value', type: 'number', required: true, min: 0, max: 100 },
        { name: 'suffix', type: 'text', defaultValue: '%' },
      ],
    },
  ],
}
