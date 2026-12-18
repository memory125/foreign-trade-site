import type { Block } from 'payload'

export const MapBlock: Block = {
  slug: 'map',
  labels: { singular: 'Map + contact', plural: 'Map + contact blocks' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'addressEn', type: 'text' },
    { name: 'addressZh', type: 'text' },
    {
      name: 'embedUrl',
      type: 'text',
      admin: { description: 'OpenStreetMap / Google Maps embed URL' },
    },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'text' },
    { name: 'hoursEn', type: 'text' },
    { name: 'hoursZh', type: 'text' },
  ],
}
