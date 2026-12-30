# Anthony Nkwa — portfolio

A one-page portfolio drawn as a night transit map: each body of work is a line from data
to interface, each station a real component, each interchange a technology the lines share.
Text types itself like a terminal, a split-flap departure board flips into place, and a
dashed red extension marches to the next stop. Everything settles to a still map under `prefers-reduced-motion`.

Next.js (App Router) + strict TypeScript, exported as static files. Blog posts are
written in Sanity and read when the site is built. No runtime secrets.

## Run it

Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # serve out/ locally
npm run validate   # every check CI runs: format, lint, types, knip, tests, build, e2e
```

GitHub repos and live-site links are fetched and checked when the site is built, so a
push (which rebuilds the site) refreshes them. `prebuild` clears Next's fetch cache so a
build never reuses an earlier build's responses.

Deploy `out/` to any static host (Vercel, Netlify, Cloudflare Pages, S3).

## Edit the content

Each line of work has its own file in [`src/content/lines/`](src/content/lines/): its
stations, stack, summary, Experience entry and screenshots. The shapes are in
[`src/content/types.ts`](src/content/types.ts), and
[`src/content/network.ts`](src/content/network.ts) puts the lines together with the
interchanges (shared tech) and the next stop. Contact details are in
`src/content/contact.ts`.

Map positions are in map units (`COL` in `src/content/map.ts` for x, each line's `y`).
A `route` gives a line's track as points (90° and 45° moves only), and a station off
the main row takes its own `y`.

Screenshots live in `public/work/`. A shot listed in a line file ships only if its file
exists there at build time (e.g. `public/work/eduvault-dashboard.webp`).

## Write a Logbook post

Posts are written in the Sanity Studio in [`studio/`](studio/), a package of its own:

```bash
cd studio
npm ci
npx sanity login
npm run dev      # http://localhost:3333
npm run deploy   # publish the Studio itself to Sanity's hosting
```

The site reads published posts when it is built, so publishing does not change the live
site until it is rebuilt. Drafts are never read. The dataset is public: no token is
needed, and anything published can be read by anyone.

The build stops if there are no published posts, if two share a slug, or if one is
invalid, naming the post and the field. It also stops if Sanity cannot be reached: it
tries three times, then fails rather than ship a site without its posts. Titles are
limited to 140 characters, so they fit the preview image, and slugs to 96. Don't change a slug after publishing: links to it would break.

**Remove location data from photos before you upload them.** The Studio cannot do it: an
uploaded original is kept as it is, EXIF and GPS included, and anyone with its address
can download it, even before the post is published. The Studio only keeps the filename
and the EXIF and location fields out of Sanity's record of the image. Removing an image
from a post does not delete the upload; delete the asset itself.

To work without Sanity, use the made-up post in
[`src/content/posts.fixture.ts`](src/content/posts.fixture.ts), which has every kind of
block. Vercel builds refuse it.

```bash
LOGBOOK_SOURCE=fixture npm run dev
LOGBOOK_SOURCE=fixture npm run validate   # as CI does; the e2e test expects it
```

The build makes the page, the RSS entry (`/rss.xml`) and the preview image. The feed
and images use the address in `src/content/site.ts`; change it if the site moves. The
preview font is Big Shoulders (SIL Open Font License, `assets/OFL.txt`).

## Layout

- `src/app/` — the root layout, `globals.css` (tokens, themes and base styles only) and
  `page.tsx`, which only puts the sections in order; also `blog/` and `rss.xml/`
- `src/sections/` — one file per page section (header, hero, about, experience,
  projects, GitHub, contact, footer), each with its own `.css`
- `src/features/` — the pieces the sections are built from, each a folder with its
  components and their `.css`:
  - `network-map/` — the map (horizontal on desktop, vertical under 720px) and its key
  - `departure-board/` — the split-flap board (one row per line, plus "your team")
  - `line-section/` — one line, drawn as a carriage strip map; `reveal.tsx` rides it
    with the scroll
  - `service-history/` — the Experience list
  - `github/` — the profile card and public repos, fetched at build time
  - `contact/` — the contact form and the mailto it builds
  - `typewriter/` — text that types itself in
  - `theme/` — the day/night switch
  - `blog/` — fetching and checking posts, the Logbook list, post text and feed
- `src/content/` — everything the page says, apart from the posts
- `studio/` — the Sanity Studio where posts are written
- `src/lib/` — dates, live-link checks and the in-view hook

Files and folders are kebab-case, with named exports only (Next.js's own `layout.tsx`
and `page.tsx` are the exceptions). Unit specs sit beside the code they test
(`*.spec.ts`), and `e2e/` holds a Playwright smoke test of the built site. The full set of
rules, and which check enforces each one, is in
[`docs/conventions.md`](docs/conventions.md).
