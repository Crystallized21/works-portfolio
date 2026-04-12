import { CollectionConfig } from 'payload'

export const Shaders: CollectionConfig = {
  slug: 'shaders',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'unityVersion',
      type: 'select',
      options: ['Unity 6', 'URP', 'HDRP', 'Built-in'],
    },
    {
      name: 'shaderCode',
      type: 'code',
      admin: {
        language: 'glsl',
      },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'content',
      type: 'richText', // or maybe just use blocks
    },
  ],
}