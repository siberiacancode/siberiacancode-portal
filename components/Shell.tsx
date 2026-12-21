import type { ReactNode } from 'react';

import { RootProvider } from 'fumadocs-ui/provider/next';
import { IntlProvider } from 'react-intl';

import { intl, intlConfig } from '@/lib/intl';

import { Blog } from './Blog';
import { Header } from './Header';
import { IconSprite } from './IconSprite';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang={intlConfig.locale}>
      <body>
        <IconSprite />
        <IntlProvider {...intlConfig}>
          <RootProvider
            search={{
              preload: false,
              options: { type: 'static', api: '/search.json' },
              links: [
                [intl.formatMessage({ id: 'nav.documentation' }), '/docs/'],
                [intl.formatMessage({ id: 'nav.packages' }), '/#packages'],
                [intl.formatMessage({ id: 'nav.agentSkills' }), '/docs/skills/'],
                [intl.formatMessage({ id: 'nav.products' }), '/#products'],
                [intl.formatMessage({ id: 'nav.blog' }), '/blog/']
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
