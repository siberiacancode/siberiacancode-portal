import type { ReactNode } from 'react';

import { RootProvider } from 'fumadocs-ui/provider/next';

import { Blog } from './Blog';
import { Header } from './Header';
import { IconSprite } from './IconSprite';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang='en'>
      <body>
        <IconSprite />
        <RootProvider
          search={{
            preload: false,
            options: { type: 'static', api: '/search.json' },
            links: [
              ['Documentation', '/docs/'],
              ['Packages', '/#packages'],
              ['Agent skills', '/docs/skills/'],
              ['Products', '/#products'],
              ['Blog', '/blog/']
            ]
          }}
          theme={{ defaultTheme: 'dark', enableSystem: false, storageKey: 'scc-theme' }}
        >
          <Header blog={<Blog compact />} />
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
