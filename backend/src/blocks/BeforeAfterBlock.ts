import type { Block } from 'payload'

export const BeforeAfterBlock: Block = {
  slug: 'before-after',
  labels: { singular: 'Before / after slider', plural: 'Before / after sliders' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'beforeImage', type: 'upload', relationTo: 'media', required: true },
    { name: 'afterImage', type: 'upload', relationTo: 'media', required: true },
    { name: 'beforeLabelEn', type: 'text' },
    { name: 'beforeLabelZh', type: 'text' },
    { name: 'afterLabelEn', type: 'text' },
    { name: 'afterLabelZh', type: 'text' },
  ],
}
