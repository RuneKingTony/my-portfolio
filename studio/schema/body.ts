import { defineArrayMember, defineField } from 'sanity';
import { linkPattern, notBlank } from '../shared';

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
        rule
          .required()
          .uri({ scheme: ['http', 'https', 'mailto'] })
          .custom((href) =>
            href === undefined || linkPattern.test(href)
              ? true
              : 'Start web addresses with http:// or https://.'
          ),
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
  // Neither option cleans the file: the uploaded original is public as it is,
  // with whatever EXIF and location it carries. The first keeps the file's name
  // out of the public asset record; the second, EXIF and location.
  options: {
    storeOriginalFilename: false,
    metadata: ['blurhash', 'lqip', 'palette'],
  },
  validation: (rule) => rule.required().assetRequired(),
  fields: [
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alt text',
      description:
        'What the image shows, for people who cannot see it. Remove location data from a photo before you upload it: the original file is public as soon as it uploads.',
      validation: (rule) => rule.required().custom(notBlank),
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
      validation: (rule) => rule.required().custom(notBlank),
    }),
  ],
  preview: { select: { title: 'code' } },
});

export const bodyBlocks = [text, image, codeBlock];
