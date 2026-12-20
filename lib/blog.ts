import { loader } from 'fumadocs-core/source';

import { blog } from '@/.source/server';

import type { Language } from './i18n';

import { translate } from './i18n';

export const blogSource = loader({ baseUrl: '/en/blog', source: blog.toFumadocsSource() });
export const posts = blogSource
  .getPages()
  .sort((a, b) => b.data.date.localeCompare(a.data.date) || a.url.localeCompare(b.url));

export function blogInfo(lang: Language) {
  const t = translate(lang);
  return {
    title: t('Блог', 'Blog'),
    description:
      posts.length === 0
        ? t(
            'Видео о фронтенде, React и разработке инструментов SiberiaCanCode.',
            'Videos about frontend development, React and the tools we build at SiberiaCanCode.'
          )
        : t(
            'Статьи и видео о фронтенде, React и разработке инструментов SiberiaCanCode.',
            'Articles and videos about frontend development, React and the tools we build at SiberiaCanCode.'
          )
  };
}

export function postInfo({ data, url }: (typeof posts)[number], lang: Language) {
  const t = translate(lang);
  return {
    title: t(data.titleRu, data.title),
    description: t(data.descriptionRu, data.description),
    href: `${url}/`,
    logo: data.logo,
    date: data.date,
    dateLabel: new Intl.DateTimeFormat(lang, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(new Date(data.date))
  };
}
