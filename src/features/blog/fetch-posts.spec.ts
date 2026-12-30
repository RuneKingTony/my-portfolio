import { describe, expect, it, vi } from 'vitest';
import { type FetchData, fetchPosts } from './fetch-posts';

const reply = (status: number, result: unknown[] = []) =>
  Promise.resolve({
    ok: status === 200,
    status,
    json: () => Promise.resolve({ result }),
  });

const noPause = () => Promise.resolve();

describe('fetchPosts', () => {
  it('asks the API, not the CDN, for published posts with no token', async () => {
    const fetchData = vi.fn<FetchData>(() => reply(200, ['a post']));
    await expect(fetchPosts(fetchData, noPause)).resolves.toStrictEqual([
      'a post',
    ]);
    const [address, init] = fetchData.mock.calls[0] ?? [];
    const url = new URL(address ?? '');
    expect(url.host).toBe('srr2u76m.api.sanity.io');
    expect(url.pathname).toBe('/v2026-12-01/data/query/production');
    expect(url.searchParams.get('perspective')).toBe('published');
    expect(init?.headers).toBeUndefined();
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it('tries again after a network error or a server error', async () => {
    const fetchData = vi
      .fn<FetchData>(() => reply(200))
      .mockRejectedValueOnce(new Error('ECONNRESET'))
      .mockImplementationOnce(() => reply(503));
    await expect(fetchPosts(fetchData, noPause)).resolves.toStrictEqual([]);
    expect(fetchData).toHaveBeenCalledTimes(3);
  });

  it('gives up after three tries', async () => {
    const fetchData = vi.fn<FetchData>(() => reply(500));
    await expect(fetchPosts(fetchData, noPause)).rejects.toThrow('HTTP 500');
    expect(fetchData).toHaveBeenCalledTimes(3);
  });

  it('does not repeat a request the API refused', async () => {
    const fetchData = vi.fn<FetchData>(() => reply(400));
    await expect(fetchPosts(fetchData, noPause)).rejects.toThrow('HTTP 400');
    expect(fetchData).toHaveBeenCalledOnce();
  });
});
