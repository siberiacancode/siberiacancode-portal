import type { ReactNode } from 'react';

import Link from 'next/link';

import type { PACKAGES, PRODUCTS } from '@/lib/catalog';
import type { Locale } from '@/lib/locale';

import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';

import { Icon, Logo } from './Icon';
import { Typography } from './Typography';

interface CatalogCardProps {
  children?: ReactNode;
  item: (typeof PACKAGES)[number] | (typeof PRODUCTS)[number];
  locale: Locale;
}

export function CatalogCard({ item, locale, children }: CatalogCardProps) {
  const intl = getIntl(locale);
  const href = localized('landing' in item ? item.landing : item.href, locale);
  return (
    <Link className='card' href={href}>
      {!('id' in item) && <Icon className='out' name='arrow' />}
      <Logo name={item.logo} />
      {children}
      <div>
        <Typography as='h3' variant='card'>
          {item.name}
        </Typography>
        <Typography as='p' variant='summary'>
          {intl.formatMessage({ id: item.summaryId })}
        </Typography>
      </div>
      {'id' in item && (
        <img
          alt=''
          className='wire'
          height='600'
          loading='lazy'
          src={`/${item.id}.webp`}
          width='600'
        />
      )}
    </Link>
  );
}
