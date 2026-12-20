'use client';

import Link from 'next/link';
import { useState } from 'react';

import type { postInfo } from '@/lib/blog';

import videos from '@/lib/videos.json';

import { Icon, Logo } from './Icon';

type Article = ReturnType<typeof postInfo>;
const clips = videos.map((video) => ({
  ...video,
  href: `https://www.youtube.com/watch?v=${video.id}`
}));
type Item = (typeof clips)[number] | Article;

function Cover({ item }: { item: Item }) {
  return (
    <div className='post-cover'>
      {'id' in item ? (
        <img alt='' className='clip-cover' loading='lazy' src={`/videos/${item.id}.jpg`} />
      ) : (
        <Logo name={item.logo} />
      )}
    </div>
  );
}

function Meta({ item, showSource = false }: { item: Item; showSource?: boolean }) {
  if ('date' in item) return <time dateTime={item.date}>{item.dateLabel}</time>;
  return (
    <span className='clip-meta'>
      <Icon name='play' /> {showSource && 'YouTube · '}
      {item.duration}
    </span>
  );
}

function Cards({ items, compact = false }: { items: Item[]; compact?: boolean }) {
  const Title = compact ? 'div' : 'h3';
  return (
    <div className='posts'>
      {items.map((item) => (
        <a key={item.href} className='post' href={item.href} hrefLang={'id' in item ? 'ru' : 'en'}>
          <Cover item={item} />
          <div className='post-info'>
            <Title className='post-title'>{item.title}</Title>
            <Meta item={item} showSource={compact} />
          </div>
        </a>
      ))}
    </div>
  );
}

interface FeedProps {
  archive?: boolean;
  articles: Article[];
  compact?: boolean;
}

export function BlogFeed({ articles, compact, archive }: FeedProps) {
  const filters = {
    all: 'All',
    articles: 'Articles',
    videos: 'Videos'
  };
  const [filter, setFilter] = useState<keyof typeof filters>('all');
  if (!compact && !archive) {
    return (
      <>
        <div className='heading'>
          <h2>Blog</h2>
          <a className='more' href='/blog/'>
            View blog
            <Icon name='arrow' />
          </a>
        </div>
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
            <div aria-label='Format' className='blog-filters' role='group'>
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
            'Latest videos'
          )}
          {(!archive || channel) && (
            <a
              className='more'
              href={channel ? 'https://www.youtube.com/@siberiacancode/videos' : '/blog/'}
            >
              {channel ? 'YouTube' : 'View blog'}
              <Icon name='arrow' />
            </a>
          )}
        </div>
      )}
      {archive ? (
        <>
          <section aria-label='Featured' className='highlights'>
            {items.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                className='highlight post'
                href={item.href}
                hrefLang={'id' in item ? 'ru' : 'en'}
              >
                <Cover item={item} />
                <div className='row'>
                  <Meta item={item} />
                  <Icon name='arrow' />
                </div>
                <h2>{item.title}</h2>
                {item.description && <p>{item.description}</p>}
              </Link>
            ))}
          </section>
          <section className='archive'>
            <h2>{hasArticles ? 'More from the blog' : 'More videos'}</h2>
            {items.slice(2).map((item) => (
              <Link
                key={item.href}
                className='archive-post'
                href={item.href}
                hrefLang={'id' in item ? 'ru' : 'en'}
              >
                <Cover item={item} />
                <div className='archive-info'>
                  <Meta item={item} />
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                </div>
                <Icon name='arrow' />
              </Link>
            ))}
          </section>
        </>
      ) : (
        <Cards compact items={items.slice(0, 3)} />
      )}
    </>
  );
}
