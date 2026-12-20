import type { ReactNode } from 'react';

import { RootProvider } from 'fumadocs-ui/provider/next';

import type { LocalizedProps } from '@/lib/i18n';

import { home, RU_TRANSLATIONS, translate } from '@/lib/i18n';

import { Blog } from './Blog';
import { Header } from './Header';

export function Shell({ lang, children }: LocalizedProps & { children: ReactNode }) {
  const t = translate(lang);
  const base = home(lang);
  return (
    <html suppressHydrationWarning lang={lang}>
      <body>
        <RootProvider
          search={{
            preload: false,
            options: { type: 'static', api: '/search.json' },
            links: [
              [t('Документация', 'Documentation'), '/docs/'],
              [t('Пакеты', 'Packages'), `${base}#packages`],
              [t('Скиллы для агентов', 'Agent skills'), '/docs/skills/'],
              [t('Продукты', 'Products'), `${base}#products`],
              [t('Блог', 'Blog'), `${base}blog/`]
            ]
          }}
          i18n={{ locale: lang, translations: lang === 'ru' ? RU_TRANSLATIONS : undefined }}
          theme={{ defaultTheme: 'dark', enableSystem: false, storageKey: 'scc-theme' }}
        >
          <Header blog={<Blog compact lang={lang} />} lang={lang} />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
