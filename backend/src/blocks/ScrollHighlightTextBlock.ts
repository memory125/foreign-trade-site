import type { Block } from 'payload'

export const ScrollHighlightTextBlock: Block = {
  slug: 'scroll-highlight-text',
  labels: { singular: 'Scroll highlight text', plural: 'Scroll highlight texts' },
  fields: [
    { name: 'labelEn', type: 'text' },
    { name: 'labelZh', type: 'text' },
    { name: 'textEn', type: 'textarea', required: true },
    { name: 'textZh', type: 'textarea' },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'light',
      options: [
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
      ],
    },
  ],
}
