import { describe, expect, it } from 'vitest';
import { posts } from '@/content/posts';
import type { Post } from '@/content/types';
import { hoursLabel, newestFirst } from './posts';
import { maxTitleLength } from './preview-title';

const post = (slug: string, date: string): Post => ({
  slug,
  date,
  title: slug,
  line: 'edu',
  hours: 1,
  aiTools: [],
  summary: '',
  body: [],
});

const all = [
  post('b', '2026-02-01'),
  post('d', '2026-04-01'),
  post('a', '2026-01-01'),
  post('c', '2026-03-01'),
];

describe('posts', () => {
  it('orders newest first', () => {
    expect(newestFirst(all).map((p) => p.slug)).toStrictEqual([
      'd',
      'c',
      'b',
      'a',
    ]);
  });

  it('words the hours', () => {
    expect([hoursLabel(1), hoursLabel(2.5)]).toStrictEqual([
      '1 hour',
      '2.5 hours',
    ]);
  });

  it('gives every post its own kebab-case address and a real date', () => {
    const slugs = posts.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const p of posts) {
      expect(p.slug).toMatch(/^[a-z\d]+(?:-[a-z\d]+)*$/);
      expect(new Date(p.date).toISOString().slice(0, 10)).toBe(p.date);
    }
  });

  it('keeps every title short enough for its preview image', () => {
    for (const p of posts) {
      expect(p.title.length, `title of post "${p.slug}"`).toBeLessThanOrEqual(
        maxTitleLength
      );
    }
  });
});
