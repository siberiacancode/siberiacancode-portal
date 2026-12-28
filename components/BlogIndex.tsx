import { Rss } from 'lucide-react';

import type { Locale } from '@/lib/locale';

import { blogInfo } from '@/lib/blog';
import { localized } from '@/lib/locale';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

import { Blog } from './Blog';
import { Footer } from './Footer';

export function blogMetadata(locale: Locale = 'en') {
  const { title, description } = blogInfo(locale);
  const metadata = pageMetadata({
    locale,
    title: `${title} · ${SITE_NAME}`,
    description,
    path: '/blog/',
    image: '/og/blog.png'
  });
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { 'application/rss+xml': localized('/blog/rss.xml', locale) }
    }
  };
}

export function BlogIndex({ locale = 'en' }: { locale?: Locale }) {
  const { title, description } = blogInfo(locale);
  return (
    <div className='site journal'>
      <div className='frame'>
        <main id='main'>
          <section className='journal-intro'>
            <div className='row'>
              <h1>{title}</h1>
              <a className='feed-link' href={localized('/blog/rss.xml', locale)}>
                <Rss aria-hidden='true' />
                RSS
              </a>
            </div>
            <p>{description}</p>
          </section>
          <Blog archive />
        </main>
        <Footer locale={locale} />
      </div>
    </div>
  );
}
