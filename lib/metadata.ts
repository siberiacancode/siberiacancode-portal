import type { Metadata, Viewport } from 'next';

import type { Language } from './i18n';

import { blogPath, home, translate } from './i18n';
import { absoluteUrl, directoryUrl, SITE_NAME, SITE_URL } from './site';

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#090909' },
    { media: '(prefers-color-scheme: light)', color: '#ffffff' }
  ]
};

export const LANDING_LANGUAGES = { ru: '/', en: '/en/', 'x-default': '/' };

export const BLOG_LANGUAGES = {
  ru: blogPath('ru'),
  en: blogPath('en'),
  'x-default': blogPath('ru')
};

interface Preview {
  description: string;
  image: string;
  lang: Language;
  path: string;
  title: string;
}

export function pageMetadata({ title, description, lang, path, image }: Preview): Metadata {
  const url = absoluteUrl(directoryUrl(path));
  const languages =
    path === home(lang) ? LANDING_LANGUAGES : path === blogPath(lang) ? BLOG_LANGUAGES : undefined;
  const card = { url: absoluteUrl(image), width: 1200, height: 630, alt: title };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: languages ? 'website' : 'article',
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: lang === 'ru' ? 'ru_RU' : 'en_US',
      alternateLocale: languages ? (lang === 'ru' ? 'en_US' : 'ru_RU') : undefined,
      images: [card]
    },
    twitter: { card: 'summary_large_image', title, description, images: [card] }
  };
}

export function siteMetadata(lang: Language): Metadata {
  const t = translate(lang);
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
      title: `${SITE_NAME} — ${t('Инструменты для фронтенда', 'Tools for the frontend')}`,
      description: t(
        'Открытые библиотеки, скиллы для агентов и приложения от разработчиков из Сибири.',
        'Open-source libraries, agent skills and apps built by developers from Siberia.'
      ),
      lang,
      path: home(lang),
      image: `/social/${lang}.jpg`
    })
  };
}
