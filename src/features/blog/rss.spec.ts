import { describe, expect, it } from 'vitest';
import { buildRss } from './rss';

describe('buildRss', () => {
  const xml = buildRss(
    [
      {
        slug: 'first',
        title: 'Money & <ledgers>',
        date: '2026-03-01',
        line: 'edu',
        hours: 2,
        aiTools: [],
        summary: 'A "quoted" summary',
        body: [],
      },
    ],
    'https://example.com'
  );

  it('links each post by its full address', () => {
    expect(xml).toContain('<link>https://example.com/blog/first</link>');
    expect(xml).toContain('<pubDate>Sun, 01 Mar 2026 00:00:00 GMT</pubDate>');
  });

  it('escapes text', () => {
    expect(xml).toContain('Money &amp; &lt;ledgers&gt;');
    expect(xml).toContain('A &quot;quoted&quot; summary');
  });
});
