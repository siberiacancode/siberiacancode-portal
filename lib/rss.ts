import { posts } from '@/lib/blog';
import { getIntl } from '@/lib/intl';
import { absoluteUrl, SITE_NAME } from '@/lib/site';
import videos from '@/lib/videos.json';

import type { Locale } from './locale';

import { localized } from './locale';

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function rss(locale: Locale) {
  const intl = getIntl(locale);
  const entries = posts.length
    ? posts.map(({ url, data }) => ({
        title: data.title,
        description: data.description,
        link: absoluteUrl(`${url}/`),
        date: data.date
      }))
    : videos.map(({ id, title, description }) => ({
        title,
        description,
        link: `https://www.youtube.com/watch?v=${id}`,
        date: null
      }));
  const items = entries.map(
    ({ title, description, link, date }) => `<item>
    <title>${escapeXml(title)}</title>
    <link>${link}</link>
    <guid>${link}</guid>
    <description>${escapeXml(description)}</description>
    ${date ? `<pubDate>${new Date(date).toUTCString()}</pubDate>` : ''}
 </item>`
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
 <rss version="2.0"><channel>
 <title>${SITE_NAME} ${intl.formatMessage({ id: 'nav.blog' })}</title>
 <link>${absoluteUrl(localized('/blog/', locale))}</link>
 <description>${escapeXml(intl.formatMessage({ id: 'blog.rss' }, { name: SITE_NAME }))}</description>
 <language>${posts.length ? 'en' : 'ru'}</language>
 ${items.join('\n')}
 </channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } }
  );
}
