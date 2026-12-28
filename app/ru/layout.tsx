import type { ReactNode } from 'react';

import { Shell } from '@/components/Shell';
import { siteMetadata } from '@/lib/metadata';

import '@/app/global.css';

export { viewport } from '@/lib/metadata';
export const metadata = siteMetadata('ru');

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell locale='ru'>{children}</Shell>;
}
