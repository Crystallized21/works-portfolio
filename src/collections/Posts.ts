import { CollectionConfig } from 'payload'
import { Callout, Divider, Formula, MediaDisplay, Quote, TextContent, CodeBlock } from './Blocks';

export const Posts: CollectionConfig = {
  slug: 'posts',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    livePreview: {
      url: ( { data } ) => `${process.env.NEXT_PUBLIC_SERVER_URL}/blog/${data.slug}`,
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
        description: 'A short description of the post, to be shown in lists and previews.',
      },
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: true,
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional — used in lists and previews if provided.',
      },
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