import { CollectionConfig } from 'payload'
import { Callout, Divider, Formula, MediaDisplay, Quote, TextContent, CodeBlock } from './Blocks';

export const Shaders: CollectionConfig = {
  slug: 'shaders',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    livePreview: {
      url: ( { data } ) => `${process.env.NEXT_PUBLIC_SERVER_URL}/shaders/${data.slug}`,
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'A short description of the effect, to be shown in lists and previews.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'unityVersion',
          type: 'text',
          required: true,
        },
        {
          name: 'publishedDate',
          type: 'date',
        },
      ],
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [TextContent, CodeBlock, MediaDisplay, Formula, Callout, Quote, Divider],
    },
    {
      name: 'slug',
      type: 'text',
      admin: { position: 'sidebar' },
      hooks: {
        beforeValidate: [( { value, data } ) => value || data?.title?.toLowerCase().replace(/ /g, '-')],
      },
    },
  ],
}