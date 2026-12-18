import type { Block } from 'payload'

export const TextMarqueeBlock: Block = {
  slug: 'text-marquee',
  labels: { singular: 'Text marquee', plural: 'Text marquees' },
  fields: [
    { name: 'textEn', type: 'text', required: true },
    { name: 'textZh', type: 'text', required: true },
    {
      name: 'speed',
      type: 'select',
      defaultValue: 'normal',
      options: [
        { label: 'Slow', value: 'slow' },
        { label: 'Normal', value: 'normal' },
        { label: 'Fast', value: 'fast' },
      ],
    },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'outline',
      options: [
        { label: 'Outline', value: 'outline' },
        { label: 'Solid', value: 'solid' },
      ],
    },
  ],
}
