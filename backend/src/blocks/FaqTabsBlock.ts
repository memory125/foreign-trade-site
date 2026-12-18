import type { Block } from 'payload'

export const FaqTabsBlock: Block = {
  slug: 'faq-tabs',
  labels: { singular: 'FAQ with tabs', plural: 'FAQ with tabs' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'groups',
      type: 'array',
      required: true,
      fields: [
        { name: 'nameEn', type: 'text', required: true },
        { name: 'nameZh', type: 'text', required: true },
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
    },
  ],
}
