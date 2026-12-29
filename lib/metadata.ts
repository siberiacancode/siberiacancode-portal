import type { Metadata, Viewport } from 'next';

import type { Locale } from '@/lib/locale';

import { getIntl } from './intl';
import { absoluteUrl, directoryUrl, SITE_NAME, SITE_URL } from './site';

export function homePreview(locale: Locale) {
  const intl = getIntl(locale);
  return {
    title: intl.formatMessage({ id: 'preview.title' }),
    description: intl.formatMessage({ id: 'preview.description' })
  };
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#090909' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' }
  ]
};

interface Preview {
  description: string;
  image?: string;
  path: string;
  title: string;
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  locale = 'en'
}: Preview & { locale?: Locale }): Metadata {
  const en = absoluteUrl(directoryUrl(path));
  const ru = absoluteUrl(`/ru${directoryUrl(path)}`);
  const url = locale === 'ru' ? ru : en;
  const preview = image
    ? {
        images: [
          {
            type: 'image/png',
            url: absoluteUrl(locale === 'ru' ? image.replace('/og/', '/og/ru/') : image),
            width: 1200,
            height: 630,
            alt: title
          }
        ]
      }
    : {};
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { en, ru } },
    openGraph: {
      type:
        path === '/' || path === '/blog/' || ['/apicraft/', '/design/', '/frost/'].includes(path)
          ? 'website'
          : 'article',
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      ...preview
    },
    twitter: { card: 'summary_large_image', title, description, ...preview }
  };
}

export function productMetadata(product: 'apicraft' | 'design' | 'frost', locale: Locale) {
  const intl = getIntl(locale);
  return pageMetadata({
    locale,
    title: intl.formatMessage({ id: `${product}.title` }),
    description: intl.formatMessage({ id: `${product}.description` }),
    path: `/${product}/`
  });
}

export function siteMetadata(locale: Locale = 'en'): Metadata {
  const intl = getIntl(locale);
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    publisher: SITE_NAME,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64', type: 'image/x-icon' },
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
    },
    ...pageMetadata({
      locale,
      title: `${SITE_NAME} — ${intl.formatMessage({ id: 'preview.title' })}`,
      description: intl.formatMessage({ id: 'home.description' }),
      path: '/',
      image: '/og/home.png'
    })
  };
}
