import { describe, expect, it } from 'vitest';
import { imageSources } from './image-sources';

const url = 'https://cdn.sanity.io/i.png';

describe('imageSources', () => {
  it('offers several widths in the format the browser prefers', () => {
    const { src, srcSet } = imageSources(url, 3000);
    expect(src).toBe(`${url}?w=800&auto=format`);
    expect(srcSet).toContain(`${url}?w=400&auto=format 400w`);
    expect(srcSet).toContain(`${url}?w=1600&auto=format 1600w`);
    expect(srcSet).not.toContain('3000');
  });

  it('never asks for more than the original', () => {
    expect(imageSources(url, 600).srcSet).toBe(
      `${url}?w=400&auto=format 400w, ${url}?w=600&auto=format 600w`
    );
  });
});
