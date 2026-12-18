import type { Block } from 'payload'

export const LogoStripBlock: Block = {
  slug: 'logos',
  labels: { singular: 'Partner logo strip', plural: 'Partner logo strips' },
  fields: [
    { name: 'labelEn', type: 'text' },
    { name: 'labelZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
