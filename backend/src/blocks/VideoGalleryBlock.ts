import type { Block } from 'payload'

export const VideoGalleryBlock: Block = {
  slug: 'video-gallery',
  labels: { singular: 'Video gallery', plural: 'Video galleries' },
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
        { name: 'url', type: 'text', required: true },
        { name: 'thumbnail', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
