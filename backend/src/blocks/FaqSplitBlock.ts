import type { Block } from 'payload'

export const FaqSplitBlock: Block = {
  slug: 'faq-split',
  labels: { singular: 'FAQ with contact card', plural: 'FAQ with contact cards' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'contactNoteEn', type: 'textarea' },
    { name: 'contactNoteZh', type: 'textarea' },
    { name: 'contactLabelEn', type: 'text' },
    { name: 'contactLabelZh', type: 'text' },
    { name: 'contactHref', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'questionEn', type: 'text', required: true },
        { name: 'questionZh', type: 'text' },
        { name: 'answerEn', type: 'textarea' },
        { name: 'answerZh', type: 'textarea' },
      ],
    },
  ],
}
