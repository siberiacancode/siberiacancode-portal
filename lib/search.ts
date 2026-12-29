import type { AdvancedIndex } from 'fumadocs-core/search/server';

import { createSearchAPI } from 'fumadocs-core/search/server';

import type { Locale } from '@/lib/locale';

import { postInfo, posts } from '@/lib/blog';
import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';
import { source as englishSource, russianSource } from '@/lib/source';

const sectionLabels: Record<string, FormatjsIntl.Message['ids']> = {
  clients: 'docs.clients',
  guides: 'docs.guides',
  integrations: 'docs.integrations',
  packages: 'nav.packages',
  plugins: 'docs.plugins',
  references: 'docs.references',
  versions: 'docs.versions'
};

export function searchIndex(locale: Locale) {
  const source = locale === 'ru' ? russianSource : englishSource;
  const intl = getIntl(locale);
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
        breadcrumbs: page.slugs.slice(0, -1).map((slug) => {
          if (slug === 'google-recaptcha') return 'Google reCAPTCHA';
          if (sectionLabels[slug]) return intl.formatMessage({ id: sectionLabels[slug] });
          return slug.charAt(0).toUpperCase() + slug.slice(1);
        }),
        url: page.url,
        title: page.data.title,
        description: page.data.description,
        structuredData: page.data.structuredData
      })),
      ...entries.map((item) => ({
        ...item,
        url: localized(item.url, locale),
        id: localized(item.url, locale),
        structuredData: { headings: [], contents: [] }
      }))
    ];
  }

  return createSearchAPI('advanced', { indexes }).staticGET;
}
