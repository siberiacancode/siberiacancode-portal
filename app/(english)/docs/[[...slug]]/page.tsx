import { notFound } from 'next/navigation';

import { Documentation } from '@/components/Documentation';
import { pageMetadata } from '@/lib/metadata';
import { sectionFor } from '@/lib/navigation';
import { SITE_NAME } from '@/lib/site';
import { source } from '@/lib/source';

export const generateStaticParams = () => source.generateParams();
export const dynamicParams = false;

interface DocProps {
  params: Promise<{ slug?: string[] }>;
}

async function getDoc(params: DocProps['params']) {
  const route = await params;
  return source.getPage(route.slug) ?? notFound();
}

export async function generateMetadata({ params }: DocProps) {
  const page = await getDoc(params);
  const section = sectionFor(page.slugs);
  const title = [page.data.title, section.framework, section.title]
    .filter((part, index, parts) => part && parts.indexOf(part) === index)
    .join(' · ');
  return pageMetadata({
    title: page.slugs.length ? `${title} · ${SITE_NAME}` : page.data.title,
    description: page.data.description || `${title} documentation and examples.`,
    lang: 'en',
    path: page.url,
    image: `/og${page.url}.png`
  });
}

export default async function Page({ params }: DocProps) {
  const page = await getDoc(params);
  return <Documentation page={page} />;
}
