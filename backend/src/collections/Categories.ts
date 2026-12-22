import type { CollectionConfig } from 'payload'

import { categoryPreviewUrl, previewButtonComponent } from '../components/admin/preview'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'sortOrder'],
    preview: categoryPreviewUrl,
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
      label: { en: 'Name', zh: '名称' },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'URL-friendly identifier, e.g. industrial-machinery' },
    },
    {
      name: 'description',
      type: 'text',
      localized: true,
    },
    {
      name: 'icon',
      type: 'select',
      options: [
        { label: 'Factory', value: 'factory' },
        { label: 'Electronics', value: 'cpu' },
        { label: 'Packaging', value: 'package' },
        { label: 'Precision', value: 'cog' },
        { label: 'Safety', value: 'shield' },
        { label: 'General', value: 'box' },
      ],
      defaultValue: 'box',
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
