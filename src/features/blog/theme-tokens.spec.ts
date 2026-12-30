import { describe, expect, it } from 'vitest';
import { darkTokens } from './theme-tokens';

describe('darkTokens', () => {
  const token = darkTokens(
    ":root { --ink: #fff; }\n:root[data-theme='light'] { --ink: #000; }"
  );

  it('reads the dark value', () => {
    expect(token('--ink')).toBe('#fff');
  });

  it('refuses an unknown name', () => {
    expect(() => token('--nope')).toThrow('No colour --nope');
  });
});
