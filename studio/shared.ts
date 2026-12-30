// Values the site has too. Keep this file free of imports: the site's specs load
// it without installing the studio, and compare it with src/.

/** Same as maxTitleLength in src/features/blog/preview-title.ts. */
export const maxTitleLength = 140;

/**
 * The lines in src/content/network.ts, in map order, then the blog-only choice
 * in src/content/portfolio.ts.
 */
export const lineOptions = [
  { title: 'GVR Labs', value: 'gvr' },
  { title: 'Fintech', value: 'fin' },
  { title: 'EduVault', value: 'edu' },
  { title: 'Anchor Fit', value: 'anc' },
  { title: 'Pharma-AID', value: 'pha' },
  { title: 'E-commerce', value: 'ecm' },
  { title: 'Algo Script', value: 'mt5' },
  { title: 'Portfolio', value: 'site' },
];

export const slugPattern = /^[a-z\d]+(?:-[a-z\d]+)*$/;

export const slugify = (title: string): string =>
  title
    .normalize('NFKD')
    .replaceAll(/\p{M}/gu, '')
    .toLowerCase()
    .split(/[^a-z\d]+/)
    .filter(Boolean)
    .join('-')
    .slice(0, 96)
    .replace(/-$/, '');
