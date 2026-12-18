import type { Block } from 'payload'

export const LanguageCardsBlock: Block = {
  slug: 'language-cards',
  labels: { singular: 'Language cards', plural: 'Language cards' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
  ],
}
