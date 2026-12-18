import type { Block } from 'payload'

export const DownloadBlock: Block = {
  slug: 'downloads',
  labels: { singular: 'Resource downloads', plural: 'Resource downloads' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        { name: 'titleEn', type: 'text', required: true },
        { name: 'titleZh', type: 'text', required: true },
        { name: 'descriptionEn', type: 'text' },
        { name: 'descriptionZh', type: 'text' },
        { name: 'fileUrl', type: 'text', required: true },
        { name: 'fileName', type: 'text' },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'file',
          options: [
            { label: 'File', value: 'file' },
            { label: 'Catalog', value: 'catalog' },
            { label: 'Certificate', value: 'certificate' },
            { label: 'Video', value: 'video' },
          ],
        },
      ],
    },
  ],
}
