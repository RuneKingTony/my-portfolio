import { lineById } from '@/content/network';
import { blogProject } from '@/content/blog-project';
import type { Post } from '@/content/types';

/** The code, name and colour a post is labelled with. */
export const postLine = (id: Post['line']) =>
  id === blogProject.id ? blogProject : lineById(id);

/** Newest first. */
export const newestFirst = (all: Post[]): Post[] =>
  all.toSorted((a, b) => b.date.localeCompare(a.date));

export const hoursLabel = (hours: number): string =>
  `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
