import type { Block } from 'payload'

export const CounterBlock: Block = {
  slug: 'counters',
  labels: { singular: 'Animated counters', plural: 'Animated counters' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'value', type: 'number', required: true },
        { name: 'suffix', type: 'text' },
        { name: 'labelEn', type: 'text', required: true },
        { name: 'labelZh', type: 'text', required: true },
      ],
    },
  ],
}
