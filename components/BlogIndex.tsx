import { Rss } from 'lucide-react';

import type { Locale } from '@/lib/locale';

import { blogInfo } from '@/lib/blog';
import { localized } from '@/lib/locale';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

import { Blog } from './Blog';
import { Button } from './Button';
import { Footer } from './Footer';
import { Typography } from './Typography';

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
              <Typography as='h1' variant='display'>
                {title}
              </Typography>
              <Button
                href={localized('/blog/rss.xml', locale)}
                radius='md'
                size='md'
                type='application/rss+xml'
                variant='outline'
              >
                <Rss aria-hidden='true' />
                RSS
              </Button>
            </div>
            <Typography as='p' variant='lead'>
              {description}
            </Typography>
          </section>
          <Blog archive locale={locale} />
        </main>
        <Footer locale={locale} />
      </div>
    </div>
  );
}
