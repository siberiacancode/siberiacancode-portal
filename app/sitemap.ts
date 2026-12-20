import type { MetadataRoute } from 'next';

import { posts } from '@/lib/blog';
import { absoluteUrl, directoryUrl } from '@/lib/site';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/') },
    { url: absoluteUrl('/blog/') },
    ...[...posts, ...source.getPages()].map((page) => ({
      url: absoluteUrl(directoryUrl(page.url))
    }))
  ];
}
