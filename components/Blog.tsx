import type { LocalizedProps } from '@/lib/i18n';

import { postInfo, posts } from '@/lib/blog';

import { BlogFeed } from './BlogFeed';

interface BlogProps extends LocalizedProps {
  archive?: boolean;
  compact?: boolean;
}

export function Blog({ lang, compact, archive }: BlogProps) {
  const articles = (archive ? posts : posts.slice(0, 3)).map((post) => postInfo(post, lang));
  return <BlogFeed archive={archive} articles={articles} compact={compact} lang={lang} />;
}
