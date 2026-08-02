import { CollectionConfig } from 'payload'
import { Callout, Divider, Formula, MediaDisplay, Quote, TextContent, CodeBlock } from './Blocks';

export const VisualEffects: CollectionConfig = {
  slug: 'visualEffects',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'visualEffectType'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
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
          admin: { width: '50%' },
        },
        {
          name: 'visualEffectType',
          type: 'select',
          options: [
            { label: 'Environment Effect', value: 'environment' },
            { label: 'Combat/Ability', value: 'combat' },
            { label: 'UI/HUD VFX', value: 'ui' },
            { label: 'Stylized/Toon', value: 'stylized' },
          ],
          admin: {
            width: '50%'
          },
        },
        {
          name: 'publishedDate',
          type: 'date',
        },
      ],
    },
    {
      name: 'usedShaders',
      type: 'relationship',
      relationTo: 'shaders',
      hasMany: true,
      admin: {
        position: 'sidebar',
        description: 'Select the custom shaders that power this effect.',
      },
    },
    {
      name: 'heroLoop',
      type: 'upload',
      relationTo: 'media',
      required: true,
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
        beforeValidate: [( { value, data } ) => value || data?.name?.toLowerCase().replace(/ /g, '-')],
      },
    },
  ],
}