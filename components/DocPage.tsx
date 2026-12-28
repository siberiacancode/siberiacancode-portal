import { notFound } from 'next/navigation';

import type { Locale } from '@/lib/locale';

import { pageMetadata } from '@/lib/metadata';
import { sectionFor } from '@/lib/navigation';
import { SITE_NAME } from '@/lib/site';
import { russianSource, source } from '@/lib/source';

import { Documentation } from './Documentation';

type Page = ReturnType<typeof source.getPages>[number];
function docMetadata(page: Page, locale: Locale = 'en') {
  const section = sectionFor(page.slugs, locale);
  const title = [page.data.title, section.framework, section.title]
    .filter((part, index, parts) => part && parts.indexOf(part) === index)
    .join(' · ');
  return pageMetadata({
    title: page.slugs.length ? `${title} · ${SITE_NAME}` : page.data.title,
    description:
      page.data.description ||
      (locale === 'ru'
        ? `Документация и примеры для ${title}.`
        : `${title} documentation and examples.`),
    locale,
    path: page.url.replace(/^\/ru\//, '/'),
    image: `/og${page.url.replace(/^\/ru\//, '/')}.png`
  });
}

interface DocProps {
  params: Promise<{ slug?: string[] }>;
}
export function docRoute(locale: Locale) {
  const docs = locale === 'ru' ? russianSource : source;
  async function getDoc({ params }: DocProps) {
    return docs.getPage((await params).slug) ?? notFound();
  }
  return {
    generateStaticParams: () => docs.generateParams(),
    async generateMetadata(props: DocProps) {
      return docMetadata(await getDoc(props), locale);
    },
    async Page(props: DocProps) {
      return <Documentation locale={locale} page={await getDoc(props)} />;
    }
  };
}
