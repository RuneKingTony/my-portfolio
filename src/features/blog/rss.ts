import type { Post } from '@/content/types';
import { newestFirst } from './posts';

const escapeXml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const item = (post: Post, siteUrl: string) => {
  const url = `${siteUrl}/blog/${post.slug}`;
  return `<item>
<title>${escapeXml(post.title)}</title>
<link>${url}</link>
<guid>${url}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
<description>${escapeXml(post.summary)}</description>
</item>`;
};

/** The Logbook as an RSS 2.0 document. */
export const buildRss = (posts: Post[], siteUrl: string): string =>
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>Logbook · Anthony Nkwa</title>
<link>${siteUrl}/blog</link>
<description>Notes from building my projects.</description>
<language>en-gb</language>
${newestFirst(posts)
  .map((post) => item(post, siteUrl))
  .join('\n')}
</channel>
</rss>
`;
