import { postInfo, posts } from '@/lib/blog';

import { BlogFeed } from './BlogFeed';

interface BlogProps {
  archive?: boolean;
  compact?: boolean;
}

export function Blog({ compact, archive }: BlogProps) {
  const articles = (archive ? posts : posts.slice(0, 3)).map((post) => postInfo(post));
  return <BlogFeed archive={archive} articles={articles} compact={compact} />;
}
