import type { Post } from '@/content/types';

/** Newest first. */
export const newestFirst = (all: Post[]): Post[] =>
  all.toSorted((a, b) => b.date.localeCompare(a.date));

export const hoursLabel = (hours: number): string =>
  `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
