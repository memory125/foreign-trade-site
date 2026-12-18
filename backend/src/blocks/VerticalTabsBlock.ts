import type { Block } from 'payload'

export const VerticalTabsBlock: Block = {
  slug: 'vertical-tabs',
  labels: { singular: 'Vertical tabs', plural: 'Vertical tabs' },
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
        { name: 'tabEn', type: 'text', required: true },
        { name: 'tabZh', type: 'text' },
        { name: 'titleEn', type: 'text' },
        { name: 'titleZh', type: 'text' },
        { name: 'bodyEn', type: 'textarea' },
        { name: 'bodyZh', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'bullets',
          type: 'array',
          fields: [
            { name: 'textEn', type: 'text' },
            { name: 'textZh', type: 'text' },
          ],
        },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
