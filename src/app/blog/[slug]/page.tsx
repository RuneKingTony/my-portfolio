import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPosts } from '@/features/blog/load-posts';
import { PostBody } from '@/features/blog/post-body';
import { lineStyle, PostMeta } from '@/features/blog/post-list';
import { SiteFooter } from '@/sections/site-footer';
import { SiteHeader } from '@/sections/site-header';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = async () => {
  const posts = await getPosts();
  return posts.map(({ slug }) => ({ slug }));
};

const findPost = async (params: Props['params']) => {
  const { slug } = await params;
  const posts = await getPosts();
  return posts.find((post) => post.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  return {
    title: `${post.title} · Anthony Nkwa`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: post.date,
      images: [{ url: `/blog/${post.slug}/og.png`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await findPost(params);
  return (
    <>
      <SiteHeader skip={{ href: '#main', label: 'Skip to the post' }} />
      <main id="main">
        <article className="post" style={lineStyle(post)}>
          <header className="post-head">
            <h1>{post.title}</h1>
            <PostMeta post={post} />
          </header>
          <PostBody body={post.body} aiGotWrong={post.aiGotWrong} />
          <p className="post-back">
            <a href="/blog">All posts</a>
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
