import { z } from 'zod';
import { sanity } from '@/content/sanity';

const query = `*[_type == "post"] {
  "slug": slug.current, title, date, line, hours, aiTools, summary, aiGotWrong,
  body[] {
    ...,
    _type == "image" => {
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
}`;

/** The API itself, not its CDN, so a build sees what was just published. */
const queryUrl = `https://${sanity.projectId}.api.sanity.io/v${sanity.apiVersion}/data/query/${sanity.dataset}?${new URLSearchParams({ query, perspective: 'published' }).toString()}`;

const attempts = 3;
const answer = z.object({ result: z.array(z.unknown()) });

/** The part of `fetch` used here, so tests can stand in for the network. */
export type FetchData = (
  url: string,
  init: RequestInit
) => Promise<Pick<Response, 'ok' | 'status' | 'json'>>;

type Outcome = { posts: unknown[] } | { failure: string; retry: boolean };

async function ask(fetchData: FetchData): Promise<Outcome> {
  try {
    const res = await fetchData(queryUrl, {
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return { posts: answer.parse(await res.json()).result };
    const retry = res.status === 429 || res.status >= 500;
    return { failure: `HTTP ${res.status}`, retry };
  } catch (error) {
    return { failure: String(error), retry: true };
  }
}

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/** Every published post as Sanity returns it, unchecked. */
export async function fetchPosts(
  fetchData: FetchData = fetch,
  pause: (ms: number) => Promise<void> = wait
): Promise<unknown[]> {
  for (let attempt = 1; ; attempt += 1) {
    const outcome = await ask(fetchData);
    if ('posts' in outcome) return outcome.posts;
    if (!outcome.retry || attempt === attempts) {
      throw new Error(`Could not fetch posts from Sanity: ${outcome.failure}`);
    }
    await pause(500 * attempt);
  }
}
