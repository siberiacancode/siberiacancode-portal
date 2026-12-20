import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import type { FileRouteProps } from '@/lib/doc-files';

import { blogInfo, posts } from '@/lib/blog';
import { source } from '@/lib/source';

export const dynamic = 'force-static';
export const dynamicParams = false;

const cards = new Map([
  ...[...source.getPages(), ...posts].map(
    ({ url, data }) => [`${url}.png`, { title: data.title, description: data.description }] as const
  ),
  ['/blog.png', blogInfo()]
]);

export const generateStaticParams = () =>
  Array.from(cards.keys(), (path) => ({ slug: path.slice(1).split('/') }));

async function readFont(script: string, weight: 400 | 500) {
  const data = await readFile(
    join(process.cwd(), 'public/fonts', `inter-${script}-${weight}-normal.woff`)
  );
  return { name: 'Inter', data, weight };
}
const fonts = Promise.all(
  ['latin', 'cyrillic'].flatMap((script) => [readFont(script, 400), readFont(script, 500)])
);

// Keep short titles on one line and break API names at a word boundary.
function titleLines(title: string) {
  if (title.length <= 23) return [title];
  const boundary = title.includes(' ') ? / /g : /(?<=[a-z])(?=[A-Z])/g;
  const cuts = Array.from(title.matchAll(boundary), (match) => match.index);
  if (!cuts.length) return [title];
  const distance = (index: number) => Math.abs(index - title.length / 2);
  const cut = cuts.reduce((a, b) => (distance(a) < distance(b) ? a : b));
  return [title.slice(0, cut).trim(), title.slice(cut).trim()];
}

export async function GET(_request: Request, { params }: FileRouteProps) {
  const path = `/${(await params).slug.join('/')}`;
  const card = cards.get(path) ?? notFound();
  const { title, description } = card;
  const lines = titleLines(title);
  const fontSize = Math.min(
    lines.length === 1 ? 74 : 64,
    Math.floor(1740 / Math.max(...lines.map((line) => line.length)))
  );
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        padding: '0 94px 26px',
        background: '#000',
        color: '#fff',
        fontFamily: 'Inter'
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 54,
          left: 94,
          fontSize: 26,
          letterSpacing: '-0.03em',
          color: '#bbb'
        }}
      >
        {path.startsWith('/blog') ? 'SiberiaCanCode  /  Blog' : 'SiberiaCanCode  /  Documentation'}
      </div>
      {lines.map((line, index) => (
        <div
          key={index}
          style={{
            fontWeight: 500,
            letterSpacing: '-0.048em',
            fontSize,
            lineHeight: 1.07,
            whiteSpace: 'nowrap'
          }}
        >
          {line}
        </div>
      ))}
      {description && (
        <div
          style={{
            marginTop: 30,
            width: 880,
            fontSize: 32,
            letterSpacing: '-0.025em',
            lineHeight: 1.35,
            color: '#aaa'
          }}
        >
          {description}
        </div>
      )}
      <svg
        height='49'
        style={{ position: 'absolute', bottom: 44, right: 54 }}
        viewBox='0 0 36 40'
        width='44'
      >
        <path
          d='M18 2 33.6 11V29L18 38 2.4 29V11ZM18 10V30M9.34 15 26.66 25M9.34 25 26.66 15'
          fill='none'
          stroke='#fff'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2.4'
        />
      </svg>
    </div>,
    { width: 1200, height: 630, fonts: await fonts }
  );
}
