import { rawFixture } from '@/content/posts.fixture';
import type { Post } from '@/content/types';
import { type FetchData, fetchPosts } from './fetch-posts';
import { parsePosts } from './post-schema';

type Env = Record<string, string | undefined>;

/** Posts from Sanity, or from the fixture when LOGBOOK_SOURCE=fixture. */
export async function loadPosts(
  env: Env,
  fetchData?: FetchData
): Promise<Post[]> {
  if (env['LOGBOOK_SOURCE'] !== 'fixture') {
    return parsePosts(await fetchPosts(fetchData));
  }
  if (env['VERCEL'] !== undefined) {
    throw new Error('LOGBOOK_SOURCE=fixture must not be used on Vercel.');
  }
  return parsePosts(rawFixture);
}

let built: Promise<Post[]> | undefined;

/** The posts for this build. The dev server asks again each time. */
export function getPosts(): Promise<Post[]> {
  if (process.env.NODE_ENV !== 'production') return loadPosts(process.env);
  built ??= loadPosts(process.env);
  return built;
}
