import type { Block } from 'payload'

export const MediaTextBlock: Block = {
  slug: 'media-text',
  labels: { singular: 'Media + text row', plural: 'Media + text rows' },
  fields: [
    {
      name: 'rows',
      type: 'array',
      required: true,
      minRows: 1,
      admin: { description: 'Each row can choose its own image position, shape and size.' },
      fields: [
        { name: 'eyebrowEn', type: 'text' },
        { name: 'eyebrowZh', type: 'text' },
        { name: 'headingEn', type: 'text', required: true },
        { name: 'headingZh', type: 'text', required: true },
        { name: 'bodyEn', type: 'text' },
        { name: 'bodyZh', type: 'text' },
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        {
          name: 'layout',
          type: 'select',
          defaultValue: 'image-left',
          options: [
            { label: 'Image left', value: 'image-left' },
            { label: 'Image right', value: 'image-right' },
            { label: 'Image top', value: 'image-top' },
            { label: 'Image bottom', value: 'image-bottom' },
            { label: 'Full overlay', value: 'overlay' },
          ],
        },
        {
          name: 'shape',
          type: 'select',
          defaultValue: 'rounded',
          options: [
            { label: 'Rounded', value: 'rounded' },
            { label: 'Circle', value: 'circle' },
            { label: 'Arch', value: 'arch' },
            { label: 'Blob', value: 'blob' },
            { label: 'Square', value: 'square' },
            { label: 'Squircle', value: 'squircle' },
          ],
        },
        {
          name: 'ratio',
          type: 'select',
          defaultValue: '4:3',
          options: [
            { label: '4:3', value: '4:3' },
            { label: '1:1', value: '1:1' },
            { label: '3:4 portrait', value: '3:4' },
            { label: '16:9 wide', value: '16:9' },
          ],
        },
        {
          name: 'size',
          type: 'select',
          defaultValue: 'medium',
          options: [
            { label: 'Small image', value: 'small' },
            { label: 'Medium image', value: 'medium' },
            { label: 'Large image', value: 'large' },
          ],
        },
        {
          name: 'align',
          type: 'select',
          defaultValue: 'center',
          options: [
            { label: 'Top', value: 'top' },
            { label: 'Center', value: 'center' },
            { label: 'Bottom', value: 'bottom' },
          ],
        },
        {
          name: 'background',
          type: 'select',
          defaultValue: 'white',
          options: [
            { label: 'White', value: 'white' },
            { label: 'Soft grey', value: 'soft' },
            { label: 'Dark navy', value: 'dark' },
          ],
        },
        {
          name: 'points',
          type: 'array',
          fields: [
            { name: 'textEn', type: 'text', required: true },
            { name: 'textZh', type: 'text', required: true },
          ],
        },
        { name: 'buttonLabelEn', type: 'text' },
        { name: 'buttonLabelZh', type: 'text' },
        { name: 'buttonHref', type: 'text', defaultValue: '/contact' },
      ],
    },
  ],
}
