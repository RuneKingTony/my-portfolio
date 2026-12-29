import { PortableText, type PortableTextComponents } from '@portabletext/react';
import type { CodeBlock, ImageBlock, PostBlock } from '@/content/types';
import { imageSources } from './image-sources';
import './blog.css';

function Figure({ value }: { value: ImageBlock }) {
  return (
    <figure>
      <img
        {...imageSources(value.url, value.width)}
        sizes="(max-width: 800px) 100vw, 800px"
        width={value.width}
        height={value.height}
        alt={value.alt}
        loading="lazy"
      />
      {value.caption === undefined ? null : (
        <figcaption>{value.caption}</figcaption>
      )}
    </figure>
  );
}

function Code({ value }: { value: CodeBlock }) {
  return (
    // Long lines scroll sideways, so keyboard users need to reach it.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <pre tabIndex={0}>
      <code>{value.code}</code>
    </pre>
  );
}

// Link addresses are checked in post-schema.ts.
const components: PortableTextComponents = {
  types: { image: Figure, codeBlock: Code },
  marks: {
    link: ({ children, value }) => (
      <a href={(value as { href: string }).href}>{children}</a>
    ),
  },
};

export function PostBody({
  body,
  aiGotWrong = [],
}: {
  body: PostBlock[];
  aiGotWrong?: string[];
}) {
  return (
    <div className="post-body">
      <PortableText value={body} components={components} />
      {aiGotWrong.length > 0 ? (
        <aside className="ai-wrong" aria-labelledby="ai-wrong-title">
          <h2 id="ai-wrong-title">What the AI got wrong</h2>
          <ul>
            {aiGotWrong.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        </aside>
      ) : null}
    </div>
  );
}
