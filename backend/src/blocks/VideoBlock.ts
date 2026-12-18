import type { Block } from 'payload'

export const VideoBlock: Block = {
  slug: 'video',
  labels: { singular: 'Video embed', plural: 'Video embeds' },
  fields: [
    { name: 'headingEn', type: 'text' },
    { name: 'headingZh', type: 'text' },
    { name: 'subheadingEn', type: 'text' },
    { name: 'subheadingZh', type: 'text' },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: { description: 'YouTube / Vimeo link, or a direct embed URL' },
    },
    { name: 'poster', type: 'upload', relationTo: 'media' },
  ],
}
