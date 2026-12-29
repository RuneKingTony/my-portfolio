import { site } from '@/content/site';
import { getPosts } from '@/features/blog/load-posts';
import { buildRss } from '@/features/blog/rss';

export const dynamic = 'force-static';

export const GET = async () =>
  new Response(buildRss(await getPosts(), site.url), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
