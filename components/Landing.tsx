import type { Locale } from '@/lib/locale';

import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';
import { getReactUseStats } from '@/lib/reactuse';

import { Blog } from './Blog';
import { Button } from './Button';
import { CatalogCard } from './CatalogCard';
import { Footer } from './Footer';
import { Icon } from './Icon';
import { BoostyIcon } from './icons/BoostyIcon';
import { Landscape } from './Landscape';
import { SectionHeading } from './SectionHeading';
import { Skills } from './Skills';
import { Typography } from './Typography';
import { Usage } from './Usage';

function Hero({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <section className='hero'>
      <div className='intro'>
        <Typography as='h1' variant='display'>
          {intl.formatMessage({ id: 'home.title' }, { br: <br /> })}
        </Typography>
        <Typography as='p' variant='lead'>
          {intl.formatMessage({ id: 'home.description' })}
        </Typography>
        <div className='actions'>
          <Button href='#packages'>
            {intl.formatMessage({ id: 'home.browse' })}
            <Icon name='down' />
          </Button>
          <Button href={localized('/docs/', locale)} variant='outline'>
            <Icon name='book' />
            {intl.formatMessage({ id: 'nav.documentation' })}
          </Button>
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
      <SectionHeading
        action={{
          href: 'https://github.com/orgs/siberiacancode/repositories',
          label: intl.formatMessage({ id: 'home.repositories' })
        }}
        title={intl.formatMessage({ id: 'nav.packages' })}
      />
      <div className='bento'>
        {PACKAGES.map((item) => (
          <CatalogCard key={item.id} item={item} locale={locale}>
            {item.id === 'reactuse' && <Usage initial={stats} />}
          </CatalogCard>
        ))}
      </div>
    </section>
  );
}

function Products({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <section className='block' id='products'>
      <SectionHeading title={intl.formatMessage({ id: 'nav.products' })} />
      <div className='products'>
        {PRODUCTS.map((item) => (
          <CatalogCard key={item.href} item={item} locale={locale} />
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
        <Typography as='h2' variant='section'>
          {intl.formatMessage({ id: 'home.support' })}
        </Typography>
        <Typography as='p' variant='lead'>
          {intl.formatMessage({ id: 'home.sponsorship' })}
        </Typography>
        <Button href='https://boosty.to/siberiacancode' variant='outline'>
          <BoostyIcon />
          {intl.formatMessage({ id: 'home.boosty' })}
          <Icon name='arrow' />
        </Button>
      </div>
      <div aria-hidden='true' className='aurora'>
        <img alt='' height='840' loading='lazy' src='/landscape/lights.webp' width='2000' />
        <img alt='' height='840' loading='lazy' src='/landscape/hills.webp' width='2000' />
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
            <Blog locale={locale} />
          </section>
          <Sponsorship locale={locale} />
        </main>
        <Footer locale={locale} />
      </div>
    </div>
  );
}
