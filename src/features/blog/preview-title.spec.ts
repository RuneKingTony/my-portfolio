import { describe, expect, it } from 'vitest';
import { maxTitleLength, previewTitleSize } from './preview-title';

describe('previewTitleSize', () => {
  it('shrinks the title as it gets longer', () => {
    const sizes = [1, 60, 61, 100, 101, maxTitleLength].map((length) =>
      previewTitleSize('a'.repeat(length))
    );
    expect(sizes).toStrictEqual([88, 88, 72, 72, 60, 60]);
  });
});
