import type { ReactNode } from 'react';

import { RootProvider } from 'fumadocs-ui/provider/next';
import { IntlProvider } from 'react-intl';

import type { Locale } from '@/lib/locale';

import { getIntl, intlConfig } from '@/lib/intl';
import { localized } from '@/lib/locale';

import { Blog } from './Blog';
import { Header } from './Header';
import { IconSprite } from './IconSprite';

export function Shell({ children, locale = 'en' }: { children: ReactNode; locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <html suppressHydrationWarning lang={locale}>
      <body>
        <IconSprite />
        <IntlProvider {...intlConfig(locale)}>
          <RootProvider
            i18n={{
              locale,
              translations:
                locale === 'ru'
                  ? {
                      'Search(search dialog)': 'Поиск',
                      'Close Search(search dialog)(aria-label)': 'Закрыть поиск',
                      'No results found(search dialog)': 'Ничего не найдено',
                      'Search failed(search dialog)': 'Ошибка поиска',
                      'Search failed, showing results for {query}(search dialog)':
                        'Ошибка поиска. Показаны результаты для {query}',
                      'On this page(table of contents)': 'На этой странице',
                      'No Headings(table of contents)': 'Нет заголовков',
                      'Copy Text(code block)(aria-label)': 'Скопировать код',
                      'Copied Text(code block)(aria-label)': 'Код скопирован',
                      'Open Sidebar(sidebar)(aria-label)': 'Открыть боковую панель',
                      'Close Sidebar(sidebar)(aria-label)': 'Закрыть боковую панель',
                      'Collapse Sidebar(sidebar)(aria-label)': 'Свернуть боковую панель'
                    }
                  : undefined
            }}
            search={{
              preload: false,
              options: { type: 'static', api: localized('/search.json', locale) },
              links: [
                [intl.formatMessage({ id: 'nav.documentation' }), localized('/docs/', locale)],
                [intl.formatMessage({ id: 'nav.packages' }), localized('/#packages', locale)],
                [intl.formatMessage({ id: 'nav.agentSkills' }), localized('/docs/skills/', locale)],
                [intl.formatMessage({ id: 'nav.products' }), localized('/#products', locale)],
                [intl.formatMessage({ id: 'nav.blog' }), localized('/blog/', locale)]
              ]
            }}
            theme={{ defaultTheme: 'dark', enableSystem: false, storageKey: 'scc-theme' }}
          >
            <Header blog={<Blog compact />} />
            {children}
          </RootProvider>
        </IntlProvider>
      </body>
    </html>
  );
}
