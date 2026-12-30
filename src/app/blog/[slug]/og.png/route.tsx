import { getPosts } from '@/features/blog/load-posts';
import { postLine } from '@/features/blog/posts';
import { previewImage } from '@/features/blog/preview-image';
import { longDate } from '@/lib/dates';

export const dynamic = 'force-static';
export const dynamicParams = false;

export const generateStaticParams = async () => {
  const posts = await getPosts();
  return posts.map(({ slug }) => ({ slug }));
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return new Response(null, { status: 404 });
  const line = postLine(post.line);
  return previewImage({
    kicker: `Logbook · ${line.name}`,
    title: post.title,
    byline: `Anthony Nkwa · ${longDate(new Date(post.date))}`,
    // line.color is "var(--l-xyz)"; the image needs the value behind it.
    accent: line.color.slice(4, -1),
  });
}
