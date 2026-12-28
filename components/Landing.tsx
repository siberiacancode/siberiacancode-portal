import Link from 'next/link';

import type { Locale } from '@/lib/locale';

import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';
import { getReactUseStats } from '@/lib/reactuse';

import { Blog } from './Blog';
import { Footer } from './Footer';
import { Icon, Logo } from './Icon';
import { Landscape } from './Landscape';
import { Skills } from './Skills';
import { Usage } from './Usage';

function Hero({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <section className='hero'>
      <div className='intro'>
        <h1>{intl.formatMessage({ id: 'home.title' }, { br: <br /> })}</h1>
        <p>{intl.formatMessage({ id: 'home.description' })}</p>
        <div className='actions'>
          <a className='btn primary' href='#packages'>
            {intl.formatMessage({ id: 'home.browse' })}
            <Icon name='down' />
          </a>
          <Link className='btn' href={localized('/docs/', locale)}>
            <Icon name='book' />
            {intl.formatMessage({ id: 'nav.documentation' })}
          </Link>
        </div>
      </div>
      <Landscape />
    </section>
  );
}

async function Packages({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  const stats = await getReactUseStats(AbortSignal.timeout(5000));
  return (
    <section className='block' id='packages'>
      <div className='heading'>
        <h2>{intl.formatMessage({ id: 'nav.packages' })}</h2>
        <a className='more' href='https://github.com/orgs/siberiacancode/repositories'>
          {intl.formatMessage({ id: 'home.repositories' })}
          <Icon name='arrow' />
        </a>
      </div>
      <div className='bento'>
        {PACKAGES.map((item) => (
          <Link
            key={item.id}
            className='card'
            href={localized('landing' in item ? item.landing : item.href, locale)}
          >
            <Logo name={item.logo} />
            {item.id === 'reactuse' && <Usage initial={stats} />}
            <div>
              <h3>{item.name}</h3>
              <p>{intl.formatMessage({ id: item.summaryId })}</p>
            </div>
            <img
              alt=''
              className='wire'
              height='600'
              loading='lazy'
              src={`/${item.id}.webp`}
              width='600'
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

function Products({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <section className='block' id='products'>
      <div className='heading'>
        <h2>{intl.formatMessage({ id: 'nav.products' })}</h2>
      </div>
      <div className='products'>
        {PRODUCTS.map((item) => (
          <a key={item.href} className='card' href={localized(item.href, locale)}>
            <Icon className='out' name='arrow' />
            <Logo name={item.logo} />
            <div>
              <h3>{item.name}</h3>
              <p>{intl.formatMessage({ id: item.summaryId })}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Sponsorship({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <section id='sponsors'>
      <div>
        <h2>{intl.formatMessage({ id: 'home.support' })}</h2>
        <p>{intl.formatMessage({ id: 'home.sponsorship' })}</p>
        <a className='btn' href='https://boosty.to/siberiacancode'>
          <Icon name='boosty' />
          {intl.formatMessage({ id: 'home.boosty' })}
          <Icon name='arrow' />
        </a>
      </div>
      <div aria-hidden='true' className='aurora'>
        <img alt='' height='840' loading='lazy' src='/lights.webp' width='2000' />
        <img alt='' height='840' loading='lazy' src='/hills.webp' width='2000' />
      </div>
    </section>
  );
}

export function Landing({ locale = 'en' }: { locale?: Locale }) {
  return (
    <div className='site'>
      <div className='frame'>
        <main id='main'>
          <Hero locale={locale} />
          <div aria-hidden='true' className='ribbon' />
          <Packages locale={locale} />
          <Skills />
          <Products locale={locale} />
          <section className='block' id='blog'>
            <Blog />
          </section>
          <Sponsorship locale={locale} />
        </main>
        <Footer locale={locale} />
      </div>
    </div>
  );
}
