import { Block } from 'payload'

export const TextContent: Block = {
  slug: 'textContent',
  fields: [
    {
      name: 'body',
      type: 'richText',
      required: true
    }
  ],
}

export const ShaderCode: Block = {
  slug: 'shaderCode',
  fields: [
    {
      name: 'fileName',
      type: 'text',
    },
    {
      name: 'language',
      type: 'select',
      required: true,
      defaultValue: 'glsl',
      options: [
        { label: 'GLSL', value: 'glsl' },
        { label: 'HLSL', value: 'hlsl' },
        { label: 'C#' , value: 'csharp' },
        { label: 'C++' , value: 'cpp' },
        { label: 'JavaScript', value: 'javascript' },
        { label: 'TypeScript', value: 'typescript' },
        { label: 'WGSL', value: 'wgsl' },
        { label: 'Plain Text', value: 'text' },
      ],
    },
    {
      name: 'code',
      type: 'code',
      // fallback
      admin: { language: 'glsl' },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}


export const MediaDisplay: Block = {
  slug: 'mediaDisplay',
  fields: [
    {
      name: 'type',
      type: 'select',
      options: [
        {
          label: 'Single',
          value: 'single'
        },
        {
          label: 'Side-by-Side',
          value: 'split'
        },
      ],
      defaultValue: 'single',
    },
    {
      name: 'primaryMedia',
      type: 'upload',
      relationTo: 'media',
      required: true
    },
    {
      name: 'secondaryMedia',
      type: 'upload',
      relationTo: 'media',
      admin: { condition: ( _, data ) => data?.type === 'split' },
    },
  ],
}

export const MathFormula: Block = {
  slug: 'mathFormula',
  fields: [
    {
      name: 'formula',
      type: 'text'
    },
    {
      name: 'explanation',
      type: 'text',
    },
  ],
}

export const Callout: Block = {
  slug: 'callout',
  fields: [
    {
      name: 'type',
      type: 'select',
      options: [
        {
          label: 'Note',
          value: 'note'
        },
        {
          label: 'Warning',
          value: 'warning'
        },
        {
          label: 'Optimization',
          value: 'perf'
        },
      ],
      defaultValue: 'note',
    },
    {
      name: 'message',
      type: 'textarea',
      required: true
    },
  ],
}