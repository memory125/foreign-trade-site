import type { Block } from 'payload'

export const PageListBlock: Block = {
  slug: 'page-list',
  labels: { singular: 'CMS page list', plural: 'CMS page lists' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'limit', type: 'number', defaultValue: 3, min: 1, max: 12 },
    { name: 'showDate', type: 'checkbox', defaultValue: true },
  ],
}
