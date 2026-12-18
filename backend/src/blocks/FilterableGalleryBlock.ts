import type { Block } from 'payload'

export const FilterableGalleryBlock: Block = {
  slug: 'filterable-gallery',
  labels: { singular: 'Filterable gallery', plural: 'Filterable galleries' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'allLabelEn', type: 'text', defaultValue: 'All' },
    { name: 'allLabelZh', type: 'text', defaultValue: '全部' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'titleEn', type: 'text' },
        { name: 'titleZh', type: 'text' },
        { name: 'categoryEn', type: 'text', required: true },
        { name: 'categoryZh', type: 'text' },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
