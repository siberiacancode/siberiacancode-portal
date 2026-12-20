import { Rss } from 'lucide-react';

import type { Language, LocalizedProps } from '@/lib/i18n';

import { blogInfo } from '@/lib/blog';
import { blogPath } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

import { Blog } from './Blog';
import { Footer } from './Footer';

export function blogMetadata(lang: Language) {
  const path = blogPath(lang);
  const { title, description } = blogInfo(lang);
  const metadata = pageMetadata({
    title: `${title} · ${SITE_NAME}`,
    description,
    path,
    lang,
    image: `/og${path.slice(0, -1)}.png`
  });
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { 'application/rss+xml': '/blog/rss.xml' } }
  };
}

export function BlogIndex({ lang }: LocalizedProps) {
  const { title, description } = blogInfo(lang);
  return (
    <div className='site journal'>
      <div className='frame'>
        <main id='main'>
          <section className='journal-intro'>
            <div className='row'>
              <h1>{title}</h1>
              <a className='feed-link' href='/blog/rss.xml'>
                <Rss aria-hidden='true' />
                RSS
              </a>
            </div>
            <p>{description}</p>
          </section>
          <Blog archive lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </div>
  );
}
