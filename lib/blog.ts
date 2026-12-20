import { loader } from 'fumadocs-core/source';

import { blog } from '@/.source/server';

export const blogSource = loader({ baseUrl: '/blog', source: blog.toFumadocsSource() });
export const posts = blogSource
  .getPages()
  .sort((a, b) => b.data.date.localeCompare(a.data.date) || a.url.localeCompare(b.url));

export function blogInfo() {
  return {
    title: 'Blog',
    description:
      posts.length === 0
        ? 'Videos about frontend development, React and the tools we build at SiberiaCanCode.'
        : 'Articles and videos about frontend development, React and the tools we build at SiberiaCanCode.'
  };
}

export function postInfo({ data, url }: (typeof posts)[number]) {
  return {
    title: data.title,
    description: data.description,
    href: `${url}/`,
    logo: data.logo,
    date: data.date,
    dateLabel: new Intl.DateTimeFormat('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    }).format(new Date(data.date))
  };
}
