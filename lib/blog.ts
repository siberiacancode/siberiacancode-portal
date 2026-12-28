import { loader } from 'fumadocs-core/source';

import type { Locale } from '@/lib/locale';

import { blog } from '@/.source/server';

import { getIntl, intl } from './intl';

export const blogSource = loader({ baseUrl: '/blog', source: blog.toFumadocsSource() });
export const posts = blogSource
  .getPages()
  .sort((a, b) => b.data.date.localeCompare(a.data.date) || a.url.localeCompare(b.url));

export function blogInfo(locale: Locale = 'en') {
  const intl = getIntl(locale);
  return {
    title: intl.formatMessage({ id: 'nav.blog' }),
    description:
      posts.length === 0
        ? intl.formatMessage({ id: 'blog.descriptionVideos' })
        : intl.formatMessage({ id: 'blog.description' })
  };
}

export function postInfo({ data, url }: (typeof posts)[number]) {
  return {
    title: data.title,
    description: data.description,
    href: `${url}/`,
    logo: data.logo,
    date: data.date,
    dateLabel: intl.formatDate(new Date(data.date), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    })
  };
}
