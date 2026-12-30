import { describe, expect, it } from 'vitest';
import type { Post } from '@/content/types';
import { hoursLabel, newestFirst, postLine } from './posts';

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

  it('labels a post with its project or the portfolio', () => {
    expect([postLine('edu').name, postLine('site').name]).toStrictEqual([
      'EduVault',
      'Portfolio',
    ]);
  });

  it('words the hours', () => {
    expect([hoursLabel(1), hoursLabel(2.5)]).toStrictEqual([
      '1 hour',
      '2.5 hours',
    ]);
  });
});
