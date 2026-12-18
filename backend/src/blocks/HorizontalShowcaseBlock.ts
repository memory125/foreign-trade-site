import type { Block } from 'payload'

export const HorizontalShowcaseBlock: Block = {
  slug: 'horizontal-showcase',
  labels: { singular: 'Horizontal showcase', plural: 'Horizontal showcases' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'hintEn', type: 'text', defaultValue: 'Keep scrolling' },
    { name: 'hintZh', type: 'text', defaultValue: '继续滚动' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'categoryEn', type: 'text' },
        { name: 'categoryZh', type: 'text' },
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text' },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'href', type: 'text' },
      ],
    },
  ],
}
