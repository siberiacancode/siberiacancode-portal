import type { Metadata, Viewport } from 'next';

import { intl } from './intl';
import { absoluteUrl, directoryUrl, SITE_NAME, SITE_URL } from './site';

export const HOME_PREVIEW = {
  title: intl.formatMessage({ id: 'preview.title' }),
  description: intl.formatMessage({ id: 'preview.description' })
};

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#090909' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' }
  ]
};

interface Preview {
  description: string;
  image: string;
  path: string;
  title: string;
}

export function pageMetadata({ title, description, path, image }: Preview): Metadata {
  const url = absoluteUrl(directoryUrl(path));
  const card = {
    type: image.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
    url: absoluteUrl(image),
    width: 1200,
    height: 630,
    alt: title
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type:
        path === '/' || path === '/blog/' || ['/apicraft/', '/design/'].includes(path)
          ? 'website'
          : 'article',
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: 'en_US',
      images: [card]
    },
    twitter: { card: 'summary_large_image', title, description, images: [card] }
  };
}

export function siteMetadata(): Metadata {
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
      title: `${SITE_NAME} — ${HOME_PREVIEW.title}`,
      description: intl.formatMessage({ id: 'home.description' }),
      path: '/',
      image: '/og/home.png'
    })
  };
}
