import type { Locale } from '@/lib/locale';

import { postInfo, posts } from '@/lib/blog';

import { BlogFeed } from './BlogFeed';

interface BlogProps {
  archive?: boolean;
  compact?: boolean;
  locale: Locale;
}

export function Blog({ compact, archive, locale }: BlogProps) {
  const articles = (archive ? posts : posts.slice(0, 3)).map((post) => postInfo(post, locale));
  return <BlogFeed archive={archive} articles={articles} compact={compact} />;
}
