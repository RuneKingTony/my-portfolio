import { lineById } from '@/content/network';
import { portfolio } from '@/content/portfolio';
import type { Post } from '@/content/types';

/** The code, name and colour a post is labelled with. */
export const postLine = (id: Post['line']) =>
  id === portfolio.id ? portfolio : lineById(id);

/** Newest first. */
export const newestFirst = (all: Post[]): Post[] =>
  all.toSorted((a, b) => b.date.localeCompare(a.date));

export const hoursLabel = (hours: number): string =>
  `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
