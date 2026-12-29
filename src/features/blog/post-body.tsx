import type { PostBlock } from '@/content/types';
import './blog.css';

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case 'heading': {
      return <h2>{block.text}</h2>;
    }
    case 'code': {
      return (
        // Long lines scroll sideways, so keyboard users need to reach it.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <pre tabIndex={0}>
          <code>{block.text}</code>
        </pre>
      );
    }
    case 'list': {
      return (
        <ul>
          {block.items.map((entry) => (
            <li key={entry}>{entry}</li>
          ))}
        </ul>
      );
    }
    case 'paragraph': {
      return <p>{block.text}</p>;
    }
  }
}

export function PostBody({
  body,
  aiGotWrong = [],
}: {
  body: PostBlock[];
  aiGotWrong?: string[];
}) {
  return (
    <div className="post-body">
      {body.map((block) => (
        <Block key={JSON.stringify(block)} block={block} />
      ))}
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
