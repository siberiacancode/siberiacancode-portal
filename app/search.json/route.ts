import type { AdvancedIndex } from 'fumadocs-core/search/server';

import { createSearchAPI } from 'fumadocs-core/search/server';

import { postInfo, posts } from '@/lib/blog';
import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

function indexes(): AdvancedIndex[] {
  const entries = [
    ...PACKAGES.filter((item) => item.href.startsWith('https:')).map((item) => ({
      title: item.name,
      description: item.summary,
      url: item.href
    })),
    ...PRODUCTS.map((product) => ({
      title: product.name,
      description: product.summary,
      url: product.href
    })),
    ...posts.map((post) => {
      const { title, description, href } = postInfo(post);
      return { title, description, url: href };
    }),
    { title: 'Packages', url: '/#packages' },
    { title: 'Products', url: '/#products' },
    { title: 'Blog', url: '/blog/' },
    { title: 'Sponsorship', url: '/#sponsors' }
  ];
  return [
    ...source.getPages().map((page) => ({
      id: page.url,
      breadcrumbs: page.slugs
        .slice(0, -1)
        .map((slug) =>
          slug === 'google-recaptcha'
            ? 'Google reCAPTCHA'
            : slug.charAt(0).toUpperCase() + slug.slice(1)
        ),
      url: page.url,
      title: page.data.title,
      description: page.data.description,
      structuredData: page.data.structuredData
    })),
    ...entries.map((item) => ({
      ...item,
      id: item.url,
      structuredData: { headings: [], contents: [] }
    }))
  ];
}

export const GET = createSearchAPI('advanced', { indexes }).staticGET;
