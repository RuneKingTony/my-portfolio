import { describe, expect, it, vi } from 'vitest';
import type { FetchData } from './fetch-posts';
import { loadPosts } from './load-posts';

const empty = () =>
  vi.fn<FetchData>(() =>
    Promise.resolve({
      ok: true,
      status: 200,
      json: () => Promise.resolve({ result: [] }),
    })
  );

describe('loadPosts', () => {
  it('reads the fixture without touching the network', async () => {
    const fetchData = empty();
    const posts = await loadPosts({ LOGBOOK_SOURCE: 'fixture' }, fetchData);
    expect(posts.map((post) => post.slug)).toStrictEqual(['sample-post']);
    expect(fetchData).not.toHaveBeenCalled();
  });

  it('asks Sanity otherwise', async () => {
    const fetchData = empty();
    await expect(loadPosts({}, fetchData)).rejects.toThrow('no published');
    expect(fetchData).toHaveBeenCalledOnce();
  });

  it('refuses the fixture on Vercel', async () => {
    await expect(
      loadPosts({ LOGBOOK_SOURCE: 'fixture', VERCEL: '1' }, empty())
    ).rejects.toThrow('must not be used on Vercel');
  });
});
