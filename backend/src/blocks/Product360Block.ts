import type { Block } from 'payload'

export const Product360Block: Block = {
  slug: 'product-360',
  labels: { singular: '360° product viewer', plural: '360° product viewers' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, required: true },
    { name: 'hintEn', type: 'text', defaultValue: 'Drag to rotate the product' },
    { name: 'hintZh', type: 'text', defaultValue: '拖动以旋转产品' },
  ],
}
