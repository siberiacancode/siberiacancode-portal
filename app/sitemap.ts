import type { MetadataRoute } from 'next';

import { posts } from '@/lib/blog';
import { BLOG_LANGUAGES, LANDING_LANGUAGES } from '@/lib/metadata';
import { absoluteUrl, directoryUrl } from '@/lib/site';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[LANDING_LANGUAGES, BLOG_LANGUAGES].flatMap((paths) => {
      const languages = Object.fromEntries(
        Object.entries(paths).map(([lang, path]) => [lang, absoluteUrl(path)])
      );
      return [paths.ru, paths.en].map((path) => ({
        url: absoluteUrl(path),
        alternates: { languages }
      }));
    }),
    ...[...posts, ...source.getPages()].map((page) => ({
      url: absoluteUrl(directoryUrl(page.url))
    }))
  ];
}
