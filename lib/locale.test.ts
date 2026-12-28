import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

import en from '../public/locale/en.json';
import ru from '../public/locale/ru.json';
import { localized } from './locale';

it('keeps message keys in sync', () => {
  expect(Object.keys(ru).sort()).toEqual(Object.keys(en).sort());
});

it('keeps paths, examples and link destinations in sync', () => {
  const pages = (root: string) =>
    readdirSync(root, { recursive: true, encoding: 'utf8' })
      .filter((path) => path.endsWith('.mdx'))
      .sort();
  const paths = pages('content/docs');
  expect(pages('content/ru/docs')).toEqual(paths);
  for (const path of paths) {
    const original = readFileSync(`content/docs/${path}`, 'utf8');
    const translated = readFileSync(`content/ru/docs/${path}`, 'utf8');
    expect(translated, path).toMatch(/\p{Script=Cyrillic}/u);
    const examples = (text: string) => text.match(/```[\s\S]*?```/g);
    expect(examples(translated), path).toEqual(examples(original));
    const links = (text: string) =>
      Array.from(text.matchAll(/\]\(([^)]+)\)/g), (match) => match[1]).sort();
    expect(links(translated), path).toEqual(
      links(original)
        .map((url) => localized(url, 'ru'))
        .sort()
    );
  }
});
