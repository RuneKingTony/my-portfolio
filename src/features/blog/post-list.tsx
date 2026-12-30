import type { CSSProperties } from 'react';
import { lineById } from '@/content/network';
import type { Post } from '@/content/types';
import { longDate } from '@/lib/dates';
import { hoursLabel } from './posts';
import './blog.css';

/** The line's colour, handed to blog.css. */
export const lineStyle = (post: Post) =>
  ({ '--line': lineById(post.line).color }) as CSSProperties;

/** Date, project line, hours and AI tools of one post. */
export function PostMeta({ post }: { post: Post }) {
  const line = lineById(post.line);
  return (
    <p className="post-meta figures">
      <span className="badge badge-md">{line.code}</span>
      <span>{line.name}</span>
      <time dateTime={post.date}>{longDate(new Date(post.date))}</time>
      <span>{hoursLabel(post.hours)}</span>
      <span>AI: {post.aiTools.join(', ') || 'none'}</span>
    </p>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug} style={lineStyle(post)}>
          <h2>
            <a href={`/blog/${post.slug}`}>{post.title}</a>
          </h2>
          <PostMeta post={post} />
          <p className="post-summary">{post.summary}</p>
        </li>
      ))}
    </ul>
  );
}
