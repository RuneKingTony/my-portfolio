import { z } from 'zod';
import { lines } from '@/content/network';
import { blogProject } from '@/content/blog-project';
import type { Post } from '@/content/types';
import { maxTitleLength } from './preview-title';

export const slugPattern = /^[a-z\d]+(?:-[a-z\d]+)*$/;

export const maxSlugLength = 96;

export const linkPattern = /^(?:https?:\/\/(?![/\\])|mailto:)/i;

/** Characters XML cannot hold: one of them would break the whole RSS feed. */
export const xmlIllegal =
  /[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu;

const clean = (value: string) => value.replaceAll(xmlIllegal, '');
const text = z.string().overwrite(clean).trim().min(1);
// The Studio saves a row left blank as "" or null: drop it.
const row = z
  .string()
  .nullable()
  .transform((entry) => clean(entry ?? '').trim());
const strings = z
  .array(row)
  .nullish()
  .transform((list) => list?.filter((entry) => entry !== ''));

const span = z.object({
  _type: z.literal('span'),
  _key: z.string(),
  text: z.string(),
  marks: z.array(z.string()).default([]),
});

const link = z.object({
  _type: z.literal('link'),
  _key: z.string(),
  href: z
    .url({ protocol: /^(?:https?|mailto)$/ })
    .regex(linkPattern, 'http and https links need "://"'),
});

const textBlock = z.object({
  _type: z.literal('block'),
  _key: z.string(),
  style: z.enum(['normal', 'h2']).default('normal'),
  listItem: z.enum(['bullet', 'number']).optional(),
  level: z.int().positive().optional(),
  children: z.array(span),
  markDefs: z.array(link).default([]),
});

const image = z.object({
  _type: z.literal('image'),
  _key: z.string(),
  url: z.url({ protocol: /^https$/, hostname: /^cdn\.sanity\.io$/ }),
  width: z.int().positive(),
  height: z.int().positive(),
  alt: text,
  caption: z.string().nullish(),
});

const codeBlock = z.object({
  _type: z.literal('codeBlock'),
  _key: z.string(),
  // Not trimmed: the indentation is part of the code.
  code: z.string().refine((code) => code.trim() !== '', 'Code is blank'),
});

const post = z.object({
  slug: z.string().max(maxSlugLength).regex(slugPattern),
  title: text.max(maxTitleLength),
  date: z.iso.date(),
  line: z.enum([...lines.map((line) => line.id), blogProject.id]),
  hours: z.number().positive(),
  aiTools: strings,
  summary: text,
  body: z
    .array(z.discriminatedUnion('_type', [textBlock, image, codeBlock]))
    .min(1),
  aiGotWrong: strings,
});

const named = z.object({ slug: z.string() });

/** Checks one post from Sanity; a bad one is named in the error. */
function parsePost(raw: unknown, index: number): Post {
  const result = post.safeParse(raw);
  if (!result.success) {
    const slug = named.safeParse(raw).data?.slug ?? `#${index + 1}`;
    const problems = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid post "${slug}": ${problems}`);
  }
  const { aiTools, aiGotWrong, body, ...rest } = result.data;
  return {
    ...rest,
    aiTools: aiTools ?? [],
    aiGotWrong: aiGotWrong ?? [],
    body: body.map((block) =>
      block._type === 'image'
        ? { ...block, caption: block.caption ?? undefined }
        : block
    ),
  };
}

/** All posts, checked. There must be at least one, each at its own address. */
export function parsePosts(raw: unknown[]): Post[] {
  if (raw.length === 0) {
    throw new Error(
      'Sanity has no published posts. Publish at least one post in the Studio, then build again.'
    );
  }
  const posts = raw.map((entry, index) => parsePost(entry, index));
  const seen = new Set<string>();
  for (const { slug } of posts) {
    if (seen.has(slug)) throw new Error(`Two posts have the slug "${slug}".`);
    seen.add(slug);
  }
  return posts;
}
