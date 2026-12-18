import type { Block } from 'payload'

export const FeatureTabsBlock: Block = {
  slug: 'feature-tabs',
  labels: { singular: 'Feature tabs', plural: 'Feature tabs' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 2,
      fields: [
        { name: 'tabEn', type: 'text', required: true },
        { name: 'tabZh', type: 'text', required: true },
        { name: 'headingEn', type: 'text', required: true },
        { name: 'headingZh', type: 'text', required: true },
        { name: 'bodyEn', type: 'text' },
        { name: 'bodyZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
