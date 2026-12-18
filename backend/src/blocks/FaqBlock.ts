import type { Block } from 'payload'

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ accordion', plural: 'FAQ accordions' },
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
        { name: 'questionEn', type: 'text', required: true },
        { name: 'questionZh', type: 'text', required: true },
        { name: 'answerEn', type: 'text', required: true },
        { name: 'answerZh', type: 'text', required: true },
      ],
    },
  ],
}
