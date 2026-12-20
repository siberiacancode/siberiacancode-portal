import type { AdvancedIndex } from 'fumadocs-core/search/server';

import { createSearchAPI } from 'fumadocs-core/search/server';

import { postInfo, posts } from '@/lib/blog';
import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { home, translate } from '@/lib/i18n';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

function indexes(): AdvancedIndex[] {
  return (['ru', 'en'] as const).flatMap((locale) => {
    const t = translate(locale);
    const entries = [
      ...PACKAGES.filter((item) => item.href.startsWith('https:')).map((item) => ({
        title: item.name,
        description: item.summary[locale],
        url: item.href
      })),
      ...PRODUCTS.map((product) => ({
        title: product.name,
        description: product.summary[locale],
        url: product.href
      })),
      ...posts.map((post) => {
        const { title, description, href } = postInfo(post, locale);
        return { title, description, url: href };
      }),
      { title: t('Пакеты', 'Packages'), url: `${home(locale)}#packages` },
      { title: t('Продукты', 'Products'), url: `${home(locale)}#products` },
      { title: t('Блог', 'Blog'), url: `${home(locale)}blog/` },
      { title: t('Спонсорство', 'Sponsorship'), url: `${home(locale)}#sponsors` }
    ];
    return [
      ...source.getPages().map((page) => ({
        id: locale + page.url,
        breadcrumbs: page.slugs
          .slice(0, -1)
          .map((slug) =>
            slug === 'google-recaptcha'
              ? 'Google reCAPTCHA'
              : slug.charAt(0).toUpperCase() + slug.slice(1)
          ),
        locale,
        url: page.url,
        title: page.data.title,
        description: page.data.description,
        structuredData: page.data.structuredData
      })),
      ...entries.map((item) => ({
        ...item,
        id: locale + item.url,
        locale,
        structuredData: { headings: [], contents: [] }
      }))
    ];
  });
}

export const GET = createSearchAPI('advanced', { indexes, localeFilter: true }).staticGET;
