// A made-up post in the shape Sanity returns, with every kind of block.
// Used by the specs, and by the site when LOGBOOK_SOURCE=fixture.

const span = (key: string, text: string, ...marks: string[]) => ({
  _type: 'span',
  _key: key,
  text,
  marks,
});

const block = (key: string, text: string, extra: object = {}) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [span(`${key}-text`, text)],
  ...extra,
});

export const rawFixture: unknown[] = [
  {
    slug: 'sample-post',
    title: 'Sample post: how a Logbook entry looks',
    date: '2026-12-29',
    line: 'edu',
    hours: 1,
    aiTools: ['Claude Code'],
    summary:
      'A placeholder that shows the layout. Replace it with a real entry before publishing.',
    body: [
      block(
        'intro',
        'This is sample text, not an account of real work. The date, project, hours and tools above are placeholders too.'
      ),
      block('heading', 'What a post can hold', { style: 'h2' }),
      block('bullet-1', 'Paragraphs and subheadings', {
        listItem: 'bullet',
        level: 1,
      }),
      block('bullet-2', 'Lists', { listItem: 'bullet', level: 1 }),
      block('bullet-3', 'Code blocks', { listItem: 'bullet', level: 1 }),
      { _type: 'codeBlock', _key: 'code', code: 'npm run validate' },
      block('number-1', 'Numbered steps', { listItem: 'number', level: 1 }),
      block('marks', '', {
        markDefs: [
          { _type: 'link', _key: 'site', href: 'https://example.com/' },
        ],
        children: [
          span('a', 'Text can be '),
          span('b', 'bold', 'strong'),
          span('c', ', '),
          span('d', 'italic', 'em'),
          span('e', ', '),
          span('f', 'code', 'code'),
          span('g', ' or '),
          span('h', 'a link', 'site'),
          span('i', '.'),
        ],
      }),
      {
        _type: 'image',
        _key: 'image',
        url: 'https://cdn.sanity.io/images/srr2u76m/production/fixture-1600x900.png',
        width: 1600,
        height: 900,
        alt: 'A placeholder picture',
        caption: 'An image with a caption.',
      },
    ],
    aiGotWrong: [
      'Sample line: describe the mistake, how you noticed it and what fixed it.',
    ],
  },
];
