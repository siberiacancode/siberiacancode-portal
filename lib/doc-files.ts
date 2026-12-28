import { notFound } from 'next/navigation';

import { russianSource, source } from './source';

export interface FileRouteProps {
  params: Promise<{ slug: string[] }>;
}

type Extension = '.md' | '.png';

export function fileParams(extension: Extension) {
  return [...source.getPages(), ...russianSource.getPages()].map((page) => ({
    slug: (page.url.slice(1) + extension).split('/')
  }));
}

export async function filePage({ params }: FileRouteProps, extension: Extension) {
  const route = await params;
  const path = route.slug.join('/');
  if (!path.endsWith(extension)) notFound();
  return (
    [...source.getPages(), ...russianSource.getPages()].find(
      (page) => page.url === `/${path.slice(0, -extension.length)}`
    ) ?? notFound()
  );
}
