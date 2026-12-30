import { defineArrayMember, defineField } from 'sanity';

const link = {
  name: 'link',
  type: 'object',
  title: 'Link',
  fields: [
    defineField({
      name: 'href',
      type: 'url',
      title: 'Address',
      validation: (rule) =>
        rule.required().uri({ scheme: ['http', 'https', 'mailto'] }),
    }),
  ],
};

const text = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Heading', value: 'h2' },
  ],
  lists: [
    { title: 'Bulleted', value: 'bullet' },
    { title: 'Numbered', value: 'number' },
  ],
  marks: {
    decorators: [
      { title: 'Bold', value: 'strong' },
      { title: 'Italic', value: 'em' },
      { title: 'Inline code', value: 'code' },
    ],
    annotations: [link],
  },
});

const image = defineArrayMember({
  type: 'image',
  validation: (rule) => rule.required().assetRequired(),
  fields: [
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alt text',
      description: 'What the image shows, for people who cannot see it.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'caption', type: 'string', title: 'Caption' }),
  ],
});

const codeBlock = defineArrayMember({
  name: 'codeBlock',
  type: 'object',
  title: 'Code block',
  fields: [
    defineField({
      name: 'code',
      type: 'text',
      title: 'Code',
      rows: 8,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'code' } },
});

export const bodyBlocks = [text, image, codeBlock];
