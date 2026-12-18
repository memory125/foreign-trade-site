import type { Block } from 'payload'

export const LogoOrbitBlock: Block = {
  slug: 'logo-orbit',
  labels: { singular: 'Logo orbit', plural: 'Logo orbits' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'centerLabelEn', type: 'text', defaultValue: 'Certified' },
    { name: 'centerLabelZh', type: 'text', defaultValue: '认证齐全' },
    { name: 'centerSubEn', type: 'text', defaultValue: 'ISO · CE · RoHS' },
    { name: 'centerSubZh', type: 'text', defaultValue: 'ISO · CE · RoHS' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'image', type: 'upload', relationTo: 'media' },
        {
          name: 'ring',
          type: 'select',
          defaultValue: 'outer',
          options: [
            { label: 'Inner', value: 'inner' },
            { label: 'Outer', value: 'outer' },
          ],
        },
      ],
    },
  ],
}
