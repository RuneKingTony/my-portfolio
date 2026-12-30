// The shapes every line of work, station and interchange is written in.

import type { MapPoint } from './map';

export type LineId = 'gvr' | 'fin' | 'edu' | 'anc' | 'pha' | 'ecm' | 'mt5';
export type InterchangeId = 'postgres' | 'node' | 'react' | 'next';

export interface Station {
  /** Map x position; stations on an interchange take its x. */
  x: number;
  /** Map y position when the station sits off the line's main row (after a bend). */
  y?: number;
  /** Name on the map. Use "\n" to break a label across two lines. */
  label: string;
  /** Full name in the line section, when it differs from the map label. */
  name?: string;
  detail: string;
  interchange?: InterchangeId;
  terminus?: boolean;
  /** Live sites for this stop. Each ships only if the build can open it (see lib/links.ts). */
  links?: { label: string; href: string }[];
}

export interface Shot {
  src: string;
  alt: string;
  caption: string;
}

export interface Service {
  /** What the work was, in a few words. Titles are descriptive, not employer job titles. */
  title: string;
  status: 'running' | 'ended' | 'shipped' | 'side';
  /** Start date for ordering, YYYY-MM. */
  since: string;
  bullets: string[];
}

export interface Line {
  id: LineId;
  code: string;
  name: string;
  role: string;
  color: string;
  /** Text colour that passes contrast on the line colour. */
  ink: string;
  /** Map y position of the line's main row. */
  y: number;
  /** Track as map points, 90° and 45° moves only. Defaults to a straight run along y. */
  route?: MapPoint[];
  period: string;
  stack: string[];
  summary: string;
  stations: Station[];
  shots?: Shot[];
  service: Service;
}

export interface Interchange {
  id: InterchangeId;
  name: string;
  x: number;
  lines: LineId[];
  note: string;
}

/** The planned extension past the last line: drawn, but not built yet. */
export interface NextStop {
  code: string;
  label: string;
  from: LineId;
  route: MapPoint[];
}

interface TextSpan {
  _type: 'span';
  _key: string;
  text: string;
  /** 'strong', 'em', 'code', or the key of a link in markDefs. */
  marks: string[];
}

interface LinkMark {
  _type: 'link';
  _key: string;
  href: string;
}

/** A paragraph, subheading or list entry. */
interface TextBlock {
  _type: 'block';
  _key: string;
  style: 'normal' | 'h2';
  listItem?: 'bullet' | 'number';
  level?: number;
  children: TextSpan[];
  markDefs: LinkMark[];
}

export interface ImageBlock {
  _type: 'image';
  _key: string;
  /** The original on Sanity's image CDN, with its size in pixels. */
  url: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface CodeBlock {
  _type: 'codeBlock';
  _key: string;
  code: string;
}

/** One piece of a post's Portable Text. */
export type PostBlock = TextBlock | ImageBlock | CodeBlock;

/** A Logbook entry, written in the Studio. */
export interface Post {
  /** The address under /blog/. */
  slug: string;
  title: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** The project the work belongs to, or 'site'; it colours the post. */
  line: LineId | 'site';
  hours: number;
  aiTools: string[];
  /** One or two sentences for the lists, the feed and link previews. */
  summary: string;
  body: PostBlock[];
  /** Shown in the "What the AI got wrong" box; leave out to hide the box. */
  aiGotWrong?: string[];
}
