import { defineArrayMember, defineField, defineType } from 'sanity';
import {
  lineOptions,
  maxSlugLength,
  maxTitleLength,
  notBlank,
  slugify,
  slugPattern,
} from '../shared';
import { bodyBlocks } from './body';

const strings = [defineArrayMember({ type: 'string' })];

export const post = defineType({
  name: 'post',
  type: 'document',
  title: 'Post',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) =>
        rule.required().max(maxTitleLength).custom(notBlank),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      description:
        'The address under /blog/. Do not change it after publishing: links to the post would break.',
      // Uniqueness among posts is the slug type's own check.
      options: { source: 'title', slugify },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const current = slug?.current ?? '';
          if (current.length > maxSlugLength) {
            return `Use ${maxSlugLength} characters at most.`;
          }
          return slugPattern.test(current)
            ? true
            : 'Use lower-case letters and numbers, joined by single hyphens.';
        }),
    }),
    defineField({
      name: 'date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'line',
      type: 'string',
      title: 'Project',
      options: { list: lineOptions, layout: 'dropdown' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'hours',
      type: 'number',
      validation: (rule) => rule.required().greaterThan(0),
    }),
    defineField({
      name: 'aiTools',
      type: 'array',
      title: 'AI tools',
      description: 'Leave empty if none were used.',
      of: strings,
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 3,
      description:
        'One or two sentences for the lists, feed and link previews.',
      validation: (rule) => rule.required().custom(notBlank),
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: bodyBlocks,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aiGotWrong',
      type: 'array',
      title: 'What the AI got wrong',
      description: 'Leave empty to hide the box.',
      of: strings,
    }),
  ],
});
