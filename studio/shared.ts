// Values the site has too. Keep this file free of imports: the site's specs load
// it without installing the studio, and compare it with src/.

/** Same as maxTitleLength in src/features/blog/preview-title.ts. */
export const maxTitleLength = 140;

/**
 * The lines in src/content/network.ts, in map order, then the blog-only choice
 * in src/content/blog-project.ts.
 */
export const lineOptions = [
  { title: 'GVR Labs', value: 'gvr' },
  { title: 'Fintech', value: 'fin' },
  { title: 'EduVault', value: 'edu' },
  { title: 'Anchor Fit', value: 'anc' },
  { title: 'Pharma-AID', value: 'pha' },
  { title: 'E-commerce', value: 'ecm' },
  { title: 'Algo Script', value: 'mt5' },
  { title: 'Blog', value: 'site' },
];

export const slugPattern = /^[a-z\d]+(?:-[a-z\d]+)*$/;

/** Same as maxSlugLength in src/features/blog/post-schema.ts. */
export const maxSlugLength = 96;

/** http and https need their "//": "https:example.com" is not a link. */
export const linkPattern = /^(?:https?:\/\/(?![/\\])|mailto:)/i;

/** Characters XML cannot hold. The build strips them from text. */
export const xmlIllegal =
  /[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu;

/** A Studio check: text the build would see as empty is refused. */
export const notBlank = (value: string | undefined): true | string =>
  value === undefined || value.replaceAll(xmlIllegal, '').trim() !== ''
    ? true
    : 'This cannot be blank.';

export const slugify = (title: string): string =>
  title
    .normalize('NFKD')
    .replaceAll(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^a-z\d]+/)
    .filter(Boolean)
    .join('-')
    .slice(0, maxSlugLength)
    .replace(/-$/, '');
