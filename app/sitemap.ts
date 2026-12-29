import type { MetadataRoute } from 'next';

import { posts } from '@/lib/blog';
import { absoluteUrl, directoryUrl } from '@/lib/site';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl('/') },
    { url: absoluteUrl('/blog/') },
    { url: absoluteUrl('/design/') },
    { url: absoluteUrl('/apicraft/') },
    { url: absoluteUrl('/frost/') },
    ...[...posts, ...source.getPages()].map((page) => ({
      url: absoluteUrl(directoryUrl(page.url))
    }))
  ].flatMap((entry) => [entry, { url: absoluteUrl(`/ru${new URL(entry.url).pathname}`) }]);
}
