import { Rss } from 'lucide-react';

import { blogInfo } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

import { Blog } from './Blog';
import { Footer } from './Footer';

export function blogMetadata() {
  const { title, description } = blogInfo();
  const metadata = pageMetadata({
    title: `${title} · ${SITE_NAME}`,
    description,
    path: '/blog/',
    image: '/og/blog.png'
  });
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { 'application/rss+xml': '/blog/rss.xml' } }
  };
}

export function BlogIndex() {
  const { title, description } = blogInfo();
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
          <Blog archive />
        </main>
        <Footer />
      </div>
    </div>
  );
}
