import type { Block } from 'payload'

export const FlipWordsBlock: Block = {
  slug: 'flip-words',
  labels: { singular: 'Rotating headline', plural: 'Rotating headlines' },
  fields: [
    { name: 'labelEn', type: 'text' },
    { name: 'labelZh', type: 'text' },
    { name: 'prefixEn', type: 'text' },
    { name: 'prefixZh', type: 'text' },
    {
      name: 'words',
      type: 'array',
      required: true,
      fields: [
        { name: 'wordEn', type: 'text', required: true },
        { name: 'wordZh', type: 'text' },
      ],
    },
    { name: 'suffixEn', type: 'text' },
    { name: 'suffixZh', type: 'text' },
    { name: 'descriptionEn', type: 'textarea' },
    { name: 'descriptionZh', type: 'textarea' },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text' },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Dark', value: 'dark' },
        { label: 'Light', value: 'light' },
      ],
    },
  ],
}
