import { describe, expect, it } from 'vitest';
import { rawFixture } from '@/content/posts.fixture';
import { parsePosts } from './post-schema';

const fixture = rawFixture[0] as Record<string, unknown>;
const changed = (changes: object) => [{ ...fixture, ...changes }];

const link = (href: string) => ({
  _type: 'block',
  _key: 'k',
  children: [],
  markDefs: [{ _type: 'link', _key: 'l', href }],
});

const withCode = (code: string) =>
  changed({ body: [{ _type: 'codeBlock', _key: 'c', code }] });

describe('parsePosts', () => {
  it('accepts every kind of block', () => {
    const [post] = parsePosts(rawFixture);
    expect(new Set(post?.body.map((block) => block._type))).toStrictEqual(
      new Set(['block', 'codeBlock', 'image'])
    );
  });

  it('allows the optional lists to be missing', () => {
    const [post] = parsePosts(changed({ aiTools: null, aiGotWrong: null }));
    expect([post?.aiTools, post?.aiGotWrong]).toStrictEqual([[], []]);
  });

  it('accepts a post about the blog', () => {
    const [post] = parsePosts(changed({ line: 'site' }));
    expect(post?.line).toBe('site');
  });

  it('drops blank rows from the lists', () => {
    const rows = ['', '  ', null, 'Claude Code'];
    const [post] = parsePosts(changed({ aiTools: rows, aiGotWrong: rows }));
    expect([post?.aiTools, post?.aiGotWrong]).toStrictEqual([
      ['Claude Code'],
      ['Claude Code'],
    ]);
  });

  it('treats a list of only blank rows as missing', () => {
    const rows = ['', ' ', null];
    const [post] = parsePosts(changed({ aiTools: rows, aiGotWrong: rows }));
    expect([post?.aiTools, post?.aiGotWrong]).toStrictEqual([[], []]);
  });

  it.each([
    ['title', 'a'.repeat(141)],
    ['date', '2026-02-30'],
    ['line', 'xyz'],
    ['hours', 0],
    ['summary', null],
    ['summary', ' \u000B '],
    ['body', []],
  ])('names the post and the field when %s is wrong', (field, value) => {
    expect(() => parsePosts(changed({ [field]: value }))).toThrow(
      `Invalid post "sample-post": ${field}`
    );
  });

  it('allows only web and mail links', () => {
    for (const href of ['https://a.example/', 'mailto:a@b.example']) {
      expect(parsePosts(changed({ body: [link(href)] }))).toHaveLength(1);
    }
    expect(() =>
      parsePosts(changed({ body: [link('javascript:alert(1)')] }))
    ).toThrow('body.0.markDefs.0.href');
  });

  it('wants "://" in web links', () => {
    for (const href of [
      'https:/example.com',
      'https:example.com',
      'http:example.com',
      'https:///example.com',
    ]) {
      expect(() => parsePosts(changed({ body: [link(href)] }))).toThrow(
        'body.0.markDefs.0.href'
      );
    }
  });

  it('strips characters XML cannot hold', () => {
    const dirty = 'a\u000Bb\u0000c\uFFFEd\uD800e 🚆';
    const [post] = parsePosts(
      changed({ title: dirty, summary: dirty, aiTools: [dirty] })
    );
    expect([post?.title, post?.summary, post?.aiTools]).toStrictEqual([
      'abcde 🚆',
      'abcde 🚆',
      ['abcde 🚆'],
    ]);
  });

  it('allows a slug of 96 characters and no more', () => {
    expect(parsePosts(changed({ slug: 'a'.repeat(96) }))).toHaveLength(1);
    expect(() => parsePosts(changed({ slug: 'a'.repeat(97) }))).toThrow(
      'slug: Too big'
    );
  });

  it('refuses blank code and keeps indentation', () => {
    expect(() => parsePosts(withCode(' \n '))).toThrow('body.0.code');
    expect(parsePosts(withCode('  indented'))[0]?.body[0]).toMatchObject({
      code: '  indented',
    });
  });

  it('wants alt text on images', () => {
    const image = {
      _type: 'image',
      _key: 'i',
      url: 'https://cdn.sanity.io/i.png',
      width: 10,
      height: 10,
    };
    expect(() => parsePosts(changed({ body: [image] }))).toThrow('body.0.alt');
  });

  it('refuses two posts at one address', () => {
    expect(() => parsePosts([fixture, fixture])).toThrow(
      'Two posts have the slug "sample-post"'
    );
  });

  it('asks for a post when there is none', () => {
    expect(() => parsePosts([])).toThrow('Publish at least one post');
  });
});
