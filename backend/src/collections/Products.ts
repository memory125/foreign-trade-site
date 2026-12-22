import type { CollectionConfig } from 'payload'

import { enhancedArray } from '../components/admin/arrayAdmin'
import { previewButtonComponent, productPreviewUrl } from '../components/admin/preview'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'sku', 'category', 'featured', 'sortOrder'],
    preview: productPreviewUrl,
    components: {
      edit: {
        PreviewButton: previewButtonComponent,
      },
    },
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      localized: true,
      required: true,
      label: { en: 'Product name', zh: '产品名称' },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'sku',
      type: 'text',
      required: true,
      label: { en: 'SKU / Model', zh: '型号' },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      index: true,
    },
    {
      name: 'summary',
      type: 'text',
      localized: true,
      required: true,
      admin: { description: 'Short marketing summary shown on cards.' },
    },
    {
      name: 'description',
      type: 'richText',
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Main image', zh: '主图' },
    },
    {
      name: 'gallery',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: { en: 'Gallery', zh: '图库' },
    },
    enhancedArray({
      name: 'specs',
      type: 'array',
      label: { en: 'Specifications', zh: '规格参数' },
      labels: {
        singular: { en: 'Specification', zh: '规格' },
        plural: { en: 'Specifications', zh: '规格' },
      },
      fields: [
        { name: 'labelEn', type: 'text', required: true, label: 'Label (EN)' },
        { name: 'labelZh', type: 'text', required: true, label: 'Label (ZH)' },
        { name: 'valueEn', type: 'text', required: true, label: 'Value (EN)' },
        { name: 'valueZh', type: 'text', required: true, label: 'Value (ZH)' },
      ],
    }),
    enhancedArray({
      name: 'features',
      type: 'array',
      label: { en: 'Key features', zh: '核心特点' },
      labels: {
        singular: { en: 'Feature', zh: '特点' },
        plural: { en: 'Key features', zh: '核心特点' },
      },
      fields: [
        { name: 'textEn', type: 'text', required: true, label: 'Text (EN)' },
        { name: 'textZh', type: 'text', required: true, label: 'Text (ZH)' },
      ],
    }),
    {
      name: 'moq',
      type: 'text',
      label: { en: 'MOQ', zh: '最小起订量' },
    },
    {
      name: 'leadTime',
      type: 'text',
      localized: true,
      label: { en: 'Lead time', zh: '交期' },
    },
    {
      name: 'certifications',
      type: 'text',
      admin: { description: 'Comma separated, e.g. CE, ISO 9001, RoHS' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
