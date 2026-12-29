'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useIntl } from 'react-intl';

import type { postInfo } from '@/lib/blog';

import { localized } from '@/lib/locale';
import videos from '@/lib/videos.json';

import { Icon, Logo } from './Icon';
import { PlayIcon } from './icons/PlayIcon';
import { SectionHeading } from './SectionHeading';
import { Typography } from './Typography';

type Article = ReturnType<typeof postInfo>;
const clips = videos.map((video) => ({
  ...video,
  href: `https://www.youtube.com/watch?v=${video.id}`
}));
type Item = (typeof clips)[number] | Article;

function VideoCover({ id }: { id: string }) {
  return <img alt='' className='clip-cover' loading='lazy' src={`/videos/${id}.jpg`} />;
}

function PostCover({ item }: { item: Item }) {
  return (
    <div className='post-cover'>
      {'id' in item ? <VideoCover id={item.id} /> : <Logo name={item.logo} />}
    </div>
  );
}

function PostMeta({ item, showSource = false }: { item: Item; showSource?: boolean }) {
  if ('date' in item) return <time dateTime={item.date}>{item.dateLabel}</time>;
  return (
    <span className='clip-meta'>
      <PlayIcon /> {showSource && 'YouTube · '}
      {item.duration}
    </span>
  );
}

function Cards({ items, compact = false }: { items: Item[]; compact?: boolean }) {
  const intl = useIntl();
  return (
    <div className='posts'>
      {items.map((item) => (
        <a
          key={item.href}
          className='post'
          href={localized(item.href, intl.locale)}
          hrefLang={'id' in item ? 'ru' : 'en'}
        >
          <PostCover item={item} />
          <div className='post-info'>
            <Typography as={compact ? 'div' : 'h3'} className='post-title' variant='post'>
              {item.title}
            </Typography>
            <PostMeta item={item} showSource={compact} />
          </div>
        </a>
      ))}
    </div>
  );
}

function FeedCard({ item, featured = false }: { item: Item; featured?: boolean }) {
  const { locale } = useIntl();
  const content = (
    <>
      <Typography as={featured ? 'h2' : 'h3'} variant={featured ? 'featured' : 'video'}>
        {item.title}
      </Typography>
      {item.description && (
        <Typography as='p' variant='body'>
          {item.description}
        </Typography>
      )}
    </>
  );

  return (
    <Link
      className={featured ? 'highlight post' : 'archive-post'}
      href={localized(item.href, locale)}
      hrefLang={'id' in item ? 'ru' : 'en'}
    >
      <PostCover item={item} />
      {featured ? (
        <>
          <div className='row'>
            <PostMeta item={item} />
            <Icon name='arrow' />
          </div>
          {content}
        </>
      ) : (
        <>
          <div className='archive-info'>
            <PostMeta item={item} />
            {content}
          </div>
          <Icon name='arrow' />
        </>
      )}
    </Link>
  );
}

interface FeedProps {
  archive?: boolean;
  articles: Article[];
  compact?: boolean;
}

export function BlogFeed({ articles, compact, archive }: FeedProps) {
  const intl = useIntl();
  const filters = {
    all: intl.formatMessage({ id: 'blog.all' }),
    articles: intl.formatMessage({ id: 'blog.articles' }),
    videos: intl.formatMessage({ id: 'blog.videos' })
  };
  const [filter, setFilter] = useState<keyof typeof filters>('all');
  if (!compact && !archive) {
    return (
      <>
        <SectionHeading
          action={{
            href: localized('/blog/', intl.locale),
            label: intl.formatMessage({ id: 'blog.view' })
          }}
          title={intl.formatMessage({ id: 'nav.blog' })}
        />
        {articles.length > 0 && <Cards items={articles} />}
        <Cards items={clips.slice(0, 3)} />
      </>
    );
  }

  const items: Item[] = [];
  for (let i = 0; i < Math.max(articles.length, clips.length); i++) {
    if (filter !== 'videos' && articles[i]) items.push(articles[i]);
    if (filter !== 'articles' && clips[i]) items.push(clips[i]);
  }

  const hasArticles = articles.length > 0;
  const channel = filter === 'videos';
  return (
    <>
      {(!archive || hasArticles) && (
        <div className={archive ? 'archive-tools' : 'blog-top row'}>
          {hasArticles ? (
            <div
              aria-label={intl.formatMessage({ id: 'blog.format' })}
              className='blog-filters'
              role='group'
            >
              {(['all', 'articles', 'videos'] as const).map((key) => (
                <button
                  key={key}
                  aria-pressed={filter === key}
                  type='button'
                  onClick={() => setFilter(key)}
                >
                  {filters[key]}
                </button>
              ))}
            </div>
          ) : (
            intl.formatMessage({ id: 'blog.latest' })
          )}
          {(!archive || channel) && (
            <a
              href={
                channel
                  ? 'https://www.youtube.com/@siberiacancode/videos'
                  : localized('/blog/', intl.locale)
              }
              className='more'
            >
              {channel ? 'YouTube' : intl.formatMessage({ id: 'blog.view' })}
              <Icon name='arrow' />
            </a>
          )}
        </div>
      )}
      {archive ? (
        <>
          <section aria-label={intl.formatMessage({ id: 'blog.featured' })} className='highlights'>
            {items.slice(0, 2).map((item) => (
              <FeedCard featured key={item.href} item={item} />
            ))}
          </section>
          <section className='archive'>
            <Typography as='h2' variant='section'>
              {hasArticles
                ? intl.formatMessage({ id: 'blog.more' })
                : intl.formatMessage({ id: 'blog.moreVideos' })}
            </Typography>
            {items.slice(2).map((item) => (
              <FeedCard key={item.href} item={item} />
            ))}
          </section>
        </>
      ) : (
        <Cards compact items={items.slice(0, 3)} />
      )}
    </>
  );
}
