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
              translations: {
                'Search(search dialog)': intl.formatMessage({ id: 'docs.search' }),
                'Close Search(search dialog)(aria-label)': intl.formatMessage({
                  id: 'docs.closeSearch'
                }),
                'No results found(search dialog)': intl.formatMessage({ id: 'docs.noResults' }),
                'Search failed(search dialog)': intl.formatMessage({ id: 'docs.searchFailed' }),
                'Search failed, showing results for {query}(search dialog)': intl.formatMessage(
                  { id: 'docs.searchFallback' },
                  { query: '{query}' }
                ),
                'On this page(table of contents)': intl.formatMessage({ id: 'blog.toc' }),
                'No Headings(table of contents)': intl.formatMessage({ id: 'docs.noHeadings' }),
                'Copy Text(code block)(aria-label)': intl.formatMessage({ id: 'docs.copyCode' }),
                'Copied Text(code block)(aria-label)': intl.formatMessage({
                  id: 'docs.copiedCode'
                }),
                'Open Sidebar(sidebar)(aria-label)': intl.formatMessage({ id: 'docs.openSidebar' }),
                'Close Sidebar(sidebar)(aria-label)': intl.formatMessage({
                  id: 'docs.closeSidebar'
                }),
                'Collapse Sidebar(sidebar)(aria-label)': intl.formatMessage({
                  id: 'docs.collapseSidebar'
                })
              }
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
            <Header blog={<Blog compact locale={locale} />} />
            {children}
          </RootProvider>
        </IntlProvider>
      </body>
    </html>
  );
}
