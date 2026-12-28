import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

import type { FileRouteProps } from '@/lib/doc-files';

import { blogInfo, posts } from '@/lib/blog';
import { homePreview } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';
import { russianSource, source } from '@/lib/source';

export const dynamic = 'force-static';
export const dynamicParams = false;

const cards = new Map([
  ...[...source.getPages(), ...russianSource.getPages(), ...posts].map(
    ({ url, data }) => [`${url}.png`, { title: data.title, description: data.description }] as const
  ),
  ['/blog.png', blogInfo()],
  ['/home.png', homePreview('en')],
  ['/ru/home.png', homePreview('ru')],
  ['/ru/blog.png', blogInfo('ru')]
]);

export const generateStaticParams = () =>
  Array.from(cards.keys(), (path) => ({ slug: path.slice(1).split('/') }));

async function readFont(weight: 400 | 600, cyrillic = false) {
  const file = cyrillic
    ? `inter-cyrillic-${weight}.ttf`
    : weight === 600
      ? 'geist-semibold.otf'
      : 'geist-regular.otf';
  const data = await readFile(join(process.cwd(), 'app/og/fonts', file));
  return { name: cyrillic ? 'Inter' : 'Geist', data, weight };
}

const fonts = Promise.all([readFont(400), readFont(600), readFont(400, true), readFont(600, true)]);

function Mark({ width, height }: { width: number; height: number }) {
  return (
    <svg height={height} viewBox='0 0 36 40' width={width}>
      <path
        d='M18 2 33.6 11V29L18 38 2.4 29V11ZM18 10V30M9.34 15 26.66 25M9.34 25 26.66 15'
        fill='none'
        stroke='#fff'
        strokeLinecap='round'
        strokeLinejoin='round'
        strokeWidth='2.4'
      />
    </svg>
  );
}

async function homeImage(ru: boolean) {
  const preview = homePreview(ru ? 'ru' : 'en');
  const background = await readFile(join(process.cwd(), 'app/og/mountains.jpg'), 'base64');
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingLeft: 68,
        fontFamily: 'Geist',
        color: '#fff',
        backgroundColor: '#090909',
        backgroundImage: `url(data:image/jpeg;base64,${background})`,
        backgroundSize: 'cover'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          position: 'absolute',
          top: 54,
          left: 66,
          gap: 14,
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: '-0.045em'
        }}
      >
        <Mark height={29} width={26} />
        {SITE_NAME.toLowerCase()}
      </div>
      <div
        style={{
          width: ru ? 660 : 460,
          fontSize: ru ? 76 : 90,
          fontWeight: 600,
          letterSpacing: '-0.055em',
          lineHeight: 1
        }}
      >
        {preview.title}
      </div>
      <div
        style={{
          width: 440,
          marginTop: 30,
          fontSize: 28,
          lineHeight: 1.28,
          letterSpacing: '-0.02em',
          color: '#ddd'
        }}
      >
        {preview.description}
      </div>
    </div>,
    { width: 1200, height: 630, fonts: await fonts }
  );
}

// Keep short titles on one line and break API names at a word boundary.
function titleLines(title: string) {
  if (title.length <= 21) return [title];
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
  if (path.endsWith('/home.png')) return homeImage(path.startsWith('/ru/'));
  const { title, description } = card;
  const lines = titleLines(title);
  const fontSize = Math.min(
    title.length > 28 ? 64 : 80,
    Math.floor(1560 / Math.max(...lines.map((line) => line.length)))
  );
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        padding: '0 96px',
        background: '#000',
        color: '#fff',
        fontFamily: 'Geist'
      }}
    >
      {lines.map((line, index) => (
        <div
          key={index}
          style={{
            fontWeight: 600,
            letterSpacing: '-0.04em',
            fontSize,
            lineHeight: 1,
            whiteSpace: 'nowrap'
          }}
        >
          {line}
        </div>
      ))}
      {description && (
        <div
          style={{
            marginTop: 32,
            maxWidth: 820,
            textWrap: 'balance',
            fontSize: description.length > 90 ? 30 : 38,
            letterSpacing: '-0.025em',
            lineHeight: 1.25,
            color: '#a8a29e'
          }}
        >
          {description}
        </div>
      )}
      <div style={{ position: 'absolute', bottom: 68, right: 80, display: 'flex' }}>
        <Mark height={49} width={44} />
      </div>
    </div>,
    { width: 1200, height: 630, fonts: await fonts }
  );
}
