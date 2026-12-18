import type { Block } from 'payload'

export const CtaSplitBlock: Block = {
  slug: 'cta-split',
  labels: { singular: 'Split CTA', plural: 'Split CTAs' },
  fields: [
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'descriptionEn', type: 'text' },
    { name: 'descriptionZh', type: 'text' },
    {
      name: 'bullets',
      type: 'array',
      fields: [
        { name: 'textEn', type: 'text' },
        { name: 'textZh', type: 'text' },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'primaryLabelEn', type: 'text', defaultValue: 'Get a quote' },
    { name: 'primaryLabelZh', type: 'text', defaultValue: '获取报价' },
    { name: 'primaryHref', type: 'text', defaultValue: '/contact' },
    { name: 'secondaryLabelEn', type: 'text' },
    { name: 'secondaryLabelZh', type: 'text' },
    { name: 'secondaryHref', type: 'text' },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'dark',
      options: [
        { label: 'Dark', value: 'dark' },
        { label: 'Light', value: 'light' },
      ],
    },
    {
      name: 'imageSide',
      type: 'select',
      defaultValue: 'right',
      options: [
        { label: 'Image left', value: 'left' },
        { label: 'Image right', value: 'right' },
      ],
    },
  ],
}
