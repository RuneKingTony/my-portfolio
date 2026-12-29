import { posts } from '@/content/posts';
import { site } from '@/content/site';
import { buildRss } from '@/features/blog/rss';

export const dynamic = 'force-static';

export const GET = () =>
  new Response(buildRss(posts, site.url), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
