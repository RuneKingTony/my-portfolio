import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { previewTitleSize } from './preview-title';
import { darkTokens } from './theme-tokens';

export const previewSize = { width: 1200, height: 630 };

interface Preview {
  kicker: string;
  title: string;
  byline: string;
  /** Name of the custom property in globals.css for the edge and kicker. */
  accent: string;
}

const file = (...parts: string[]) => path.join(process.cwd(), ...parts);

function Card({
  preview,
  token,
}: {
  preview: Preview;
  token: (name: string) => string;
}) {
  const color = token(preview.accent);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 72,
        background: token('--ground'),
        color: token('--ink'),
        borderLeft: `32px solid ${color}`,
        textTransform: 'uppercase',
      }}
    >
      <div style={{ display: 'flex', fontSize: 36, color }}>
        {preview.kicker}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: previewTitleSize(preview.title),
          lineHeight: 1,
          wordBreak: 'break-word',
        }}
      >
        {preview.title}
      </div>
      <div style={{ display: 'flex', fontSize: 32, color: token('--ink-2') }}>
        {preview.byline}
      </div>
    </div>
  );
}

/** The card shown when a Logbook page is shared. */
export async function previewImage(preview: Preview): Promise<ImageResponse> {
  const [css, font] = await Promise.all([
    readFile(file('src/app/globals.css'), 'utf8'),
    readFile(file('assets/BigShoulders-ExtraBold.ttf')),
  ]);
  return new ImageResponse(<Card preview={preview} token={darkTokens(css)} />, {
    ...previewSize,
    fonts: [{ name: 'Big Shoulders', data: font, weight: 800 }],
  });
}
