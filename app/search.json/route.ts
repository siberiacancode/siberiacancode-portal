import type { AdvancedIndex } from 'fumadocs-core/search/server';

import { createSearchAPI } from 'fumadocs-core/search/server';

import { postInfo, posts } from '@/lib/blog';
import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { intl } from '@/lib/intl';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

function indexes(): AdvancedIndex[] {
  const entries = [
    ...PACKAGES.filter((item) => item.href.startsWith('https:')).map((item) => ({
      title: item.name,
      description: intl.formatMessage({ id: item.summaryId }),
      url: item.href
    })),
    ...PRODUCTS.map((product) => ({
      title: product.name,
      description: intl.formatMessage({ id: product.summaryId }),
      url: product.href
    })),
    ...posts.map((post) => {
      const { title, description, href } = postInfo(post);
      return { title, description, url: href };
    }),
    { title: intl.formatMessage({ id: 'nav.packages' }), url: '/#packages' },
    { title: intl.formatMessage({ id: 'nav.products' }), url: '/#products' },
    { title: intl.formatMessage({ id: 'nav.blog' }), url: '/blog/' },
    { title: intl.formatMessage({ id: 'nav.sponsorship' }), url: '/#sponsors' }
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
