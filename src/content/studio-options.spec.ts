import { describe, expect, it } from 'vitest';
import { slugPattern } from '@/features/blog/post-schema';
import { maxTitleLength } from '@/features/blog/preview-title';
import * as project from '../../studio/project';
import * as studio from '../../studio/shared';
import { lines } from './network';
import { blogProject } from './blog-project';
import { sanity } from './sanity';

describe('studio/shared.ts', () => {
  it('offers every line, named as on the map, and the blog', () => {
    expect(studio.lineOptions).toStrictEqual(
      [...lines, blogProject].map(({ id, name }) => ({
        title: name,
        value: id,
      }))
    );
  });

  it('limits titles to what the preview image holds', () => {
    expect(studio.maxTitleLength).toBe(maxTitleLength);
  });

  it('writes to the project the site reads', () => {
    expect({ ...project }).toStrictEqual({
      projectId: sanity.projectId,
      dataset: sanity.dataset,
    });
    expect(studio.slugPattern.source).toBe(slugPattern.source);
  });

  it('makes kebab-case slugs from titles', () => {
    const slug = studio.slugify('  Café: why useState re-ran (twice)! ');
    expect(slug).toBe('cafe-why-usestate-re-ran-twice');
    expect(slug).toMatch(studio.slugPattern);
  });
});
