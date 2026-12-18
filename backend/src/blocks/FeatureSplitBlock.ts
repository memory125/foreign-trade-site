import type { Block } from 'payload'

export const FeatureSplitBlock: Block = {
  slug: 'feature-split',
  labels: { singular: 'Feature split', plural: 'Feature splits' },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'number', type: 'text' },
        { name: 'headingEn', type: 'text', required: true },
        { name: 'headingZh', type: 'text', required: true },
        { name: 'bodyEn', type: 'text' },
        { name: 'bodyZh', type: 'text' },
        {
          name: 'points',
          type: 'array',
          fields: [
            { name: 'textEn', type: 'text', required: true },
            { name: 'textZh', type: 'text', required: true },
          ],
        },
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'reverse',
          type: 'checkbox',
          defaultValue: false,
          admin: { description: 'Put the image on the left' },
        },
      ],
    },
  ],
}
