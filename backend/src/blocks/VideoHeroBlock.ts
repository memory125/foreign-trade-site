import type { Block } from 'payload'

export const VideoHeroBlock: Block = {
  slug: 'video-hero',
  labels: { singular: 'Video background hero', plural: 'Video background heroes' },
  fields: [
    { name: 'eyebrowEn', type: 'text' },
    { name: 'eyebrowZh', type: 'text' },
    { name: 'titleEn', type: 'text', required: true },
    { name: 'titleZh', type: 'text', required: true },
    { name: 'subtitleEn', type: 'text' },
    { name: 'subtitleZh', type: 'text' },
    {
      name: 'videoUrl',
      type: 'text',
      required: true,
      admin: { description: 'Direct .mp4/.webm URL, or a YouTube / Vimeo link' },
    },
    { name: 'poster', type: 'upload', relationTo: 'media' },
    { name: 'buttonLabelEn', type: 'text' },
    { name: 'buttonLabelZh', type: 'text' },
    { name: 'buttonHref', type: 'text', defaultValue: '/contact' },
    {
      name: 'overlay',
      type: 'select',
      defaultValue: '60',
      options: [
        { label: 'Light (40%)', value: '40' },
        { label: 'Medium (60%)', value: '60' },
        { label: 'Dark (80%)', value: '80' },
      ],
    },
  ],
}
