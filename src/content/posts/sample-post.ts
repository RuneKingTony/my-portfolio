import type { Post } from '../types';

export const samplePost: Post = {
  slug: 'sample-post',
  title: 'Sample post: how a Logbook entry looks',
  date: '2026-12-29',
  line: 'edu',
  hours: 1,
  aiTools: ['Claude Code'],
  summary:
    'A placeholder that shows the layout. Replace it with a real entry before publishing.',
  body: [
    {
      type: 'paragraph',
      text: 'This is sample text, not an account of real work. The date, project, hours and tools above are placeholders too.',
    },
    { type: 'heading', text: 'What a post can hold' },
    {
      type: 'list',
      items: ['Paragraphs and subheadings', 'Lists', 'Code blocks'],
    },
    { type: 'code', text: 'npm run validate' },
  ],
  aiGotWrong: [
    'Sample line: describe the mistake, how you noticed it and what fixed it.',
  ],
};
