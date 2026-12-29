import type { Metadata } from 'next';
import { getPosts } from '@/features/blog/load-posts';
import { PostList } from '@/features/blog/post-list';
import { newestFirst } from '@/features/blog/posts';
import { previewSize } from '@/features/blog/preview-image';
import { SiteFooter } from '@/sections/site-footer';
import { SiteHeader } from '@/sections/site-header';
import '@/sections/section.css';

const description = 'Notes from building my projects.';

export const metadata: Metadata = {
  title: 'Logbook · Anthony Nkwa',
  description,
  openGraph: {
    title: 'Logbook',
    description,
    url: '/blog',
    type: 'website',
    images: [{ url: '/blog/og.png', ...previewSize }],
  },
  twitter: { card: 'summary_large_image' },
};

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <SiteHeader skip={{ href: '#main', label: 'Skip to the posts' }} />
      <main id="main" className="logbook">
        <div className="section-head">
          <h1>Logbook</h1>
          <p>
            Notes from building my projects. <a href="/rss.xml">RSS feed</a>
          </p>
        </div>
        <PostList posts={newestFirst(posts)} />
      </main>
      <SiteFooter />
    </>
  );
}
