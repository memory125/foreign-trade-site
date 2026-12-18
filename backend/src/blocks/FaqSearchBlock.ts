import type { Block } from 'payload'

export const FaqSearchBlock: Block = {
  slug: 'faq-search',
  labels: { singular: 'FAQ with search', plural: 'FAQ with search' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'placeholderEn', type: 'text', defaultValue: 'Search questions...' },
    { name: 'placeholderZh', type: 'text', defaultValue: '搜索问题…' },
    { name: 'emptyEn', type: 'text', defaultValue: 'No matching questions found.' },
    { name: 'emptyZh', type: 'text', defaultValue: '没有找到匹配的问题。' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'questionEn', type: 'text', required: true },
        { name: 'questionZh', type: 'text', required: true },
        { name: 'answerEn', type: 'text', required: true },
        { name: 'answerZh', type: 'text', required: true },
        { name: 'categoryEn', type: 'text' },
        { name: 'categoryZh', type: 'text' },
      ],
    },
  ],
}
