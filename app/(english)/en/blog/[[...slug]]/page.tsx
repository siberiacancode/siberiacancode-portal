import { AnchorProvider, TOCItem } from 'fumadocs-core/toc';
import * as Tabs from 'fumadocs-ui/components/tabs';
import mdx from 'fumadocs-ui/mdx';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BlogIndex, blogMetadata } from '@/components/BlogIndex';
import { Footer } from '@/components/Footer';
import { InstallTab } from '@/components/InstallTab';
import { blogSource, postInfo, posts } from '@/lib/blog';
import { pageMetadata } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

interface PostProps {
  params: Promise<{ slug?: string[] }>;
}
export const dynamicParams = false;
export const generateStaticParams = () => [
  { slug: [] },
  ...posts.map((post) => ({ slug: post.slugs }))
];

async function getPost({ params }: PostProps) {
  const { slug } = await params;
  if (!slug?.length) return null;
  return blogSource.getPage(slug) ?? notFound();
}
export async function generateMetadata(props: PostProps) {
  const post = await getPost(props);
  if (!post) return blogMetadata('en');
  const { data, url } = post;
  return pageMetadata({
    title: `${data.title} · ${SITE_NAME}`,
    description: data.description,
    path: url,
    lang: 'en',
    image: `/og${url}.png`
  });
}

export default async function PostPage(props: PostProps) {
  const post = await getPost(props);
  if (!post) return <BlogIndex lang='en' />;
  const { title, date, dateLabel, description } = postInfo(post, 'en');
  const toc = post.data.toc;
  const links = toc.map(({ url, title, depth }) => (
    <TOCItem key={url} href={url} style={{ paddingLeft: Math.max(0, depth - 2) * 14 }}>
      {title}
    </TOCItem>
  ));
  const MDX = post.data.body;
  return (
    <div className='journal-page'>
      <main id='main'>
        <article className='journal-article'>
          <header>
            <Link className='byline' href='/en/blog/'>
              <ArrowLeft />
              All posts
            </Link>
            <h1>{title}</h1>
            <p className='article-summary'>{description}</p>
            <time className='article-meta' dateTime={date}>
              {dateLabel}
            </time>
          </header>
          <div className='article-content'>
            {toc.length > 0 && (
              <AnchorProvider single toc={toc}>
                <nav aria-label='On this page' className='article-toc'>
                  <div className='article-toc-wide'>
                    <strong>On this page</strong>
                    {links}
                  </div>
                  <details>
                    <summary>On this page</summary>
                    {links}
                  </details>
                </nav>
              </AnchorProvider>
            )}
            <div className='prose'>
              <MDX components={{ ...mdx, ...Tabs, CodeBlockTabsTrigger: InstallTab }} />
            </div>
          </div>
          <Link className='byline' href='/en/blog/'>
            <ArrowLeft />
            Back to the blog
          </Link>
        </article>
      </main>
      <div className='site'>
        <Footer lang='en' />
      </div>
    </div>
  );
}
