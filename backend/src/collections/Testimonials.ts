import type { CollectionConfig } from 'payload'

import { homePreviewUrl, previewButtonComponent } from '../components/admin/preview'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'company', 'country', 'rating', 'featured'],
    preview: homePreviewUrl,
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
    { name: 'quote', type: 'text', localized: true, required: true },
    { name: 'author', type: 'text', required: true },
    { name: 'role', type: 'text', localized: true },
    { name: 'company', type: 'text' },
    { name: 'country', type: 'text' },
    {
      name: 'rating',
      type: 'number',
      min: 1,
      max: 5,
      defaultValue: 5,
    },
    { name: 'featured', type: 'checkbox', defaultValue: true },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
