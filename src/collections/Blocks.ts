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

export const CodeBlock: Block = {
  slug: 'codeBlock',
  fields: [
    {
      name: 'fileName',
      type: 'text',
    },
    {
      name: 'language',
      type: 'select',
      required: true,
      defaultValue: 'text',
      options: [
        { label: 'Plain Text', value: 'text' },
        { label: 'GLSL', value: 'glsl' },
        { label: 'HLSL', value: 'hlsl' },
        { label: 'WGSL', value: 'wgsl' },
        { label: 'JavaScript', value: 'javascript' },
        { label: 'TypeScript', value: 'typescript' },
        { label: 'Python', value: 'python' },
        { label: 'C#', value: 'csharp' },
        { label: 'C++', value: 'cpp' },
        { label: 'Rust', value: 'rust' },
        { label: 'Go', value: 'go' },
        { label: 'Bash', value: 'bash' },
        { label: 'JSON', value: 'json' },
        { label: 'HTML', value: 'html' },
        { label: 'CSS', value: 'css' },
      ],
    },
    {
      name: 'code',
      type: 'code',
      admin: { language: 'text' },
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
        { label: 'Single', value: 'single' },
        { label: 'Side-by-Side', value: 'split' },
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

export const Formula: Block = {
  slug: 'formula',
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
        { label: 'Note', value: 'note' },
        { label: 'Warning', value: 'warning' },
        { label: 'Performance', value: 'perf' },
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

export const Quote: Block = {
  slug: 'quote',
  fields: [
    {
      name: 'text',
      type: 'textarea',
      required: true,
    },
    {
      name: 'attribution',
      type: 'text',
      admin: {
        description: 'Optional — who said it, or the source.',
      },
    },
  ],
}

export const Divider: Block = {
  slug: 'divider',
  fields: [],
}