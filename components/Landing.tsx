import Link from 'next/link';

import type { LocalizedProps } from '@/lib/i18n';

import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { translate } from '@/lib/i18n';

import { Blog } from './Blog';
import { Footer } from './Footer';
import { Icon, Logo } from './Icon';
import { Landscape } from './Landscape';
import { Skills } from './Skills';
import { Usage } from './Usage';

function Hero({ lang }: LocalizedProps) {
  const t = translate(lang);
  return (
    <section className='hero'>
      <div className='intro'>
        <h1>
          {t('Инструменты', 'Tools for')}
          <br />
          {t('для фронтенда', 'the frontend')}
        </h1>
        <p>
          {t(
            'Открытые библиотеки, скиллы для агентов и приложения от разработчиков из Сибири.',
            'Open-source libraries, agent skills and apps built by developers from Siberia.'
          )}
        </p>
        <div className='actions'>
          <a className='btn primary' href='#packages'>
            {t('Смотреть пакеты', 'Browse packages')}
            <Icon name='down' />
          </a>
          <Link className='btn' href='/docs/'>
            <Icon name='book' />
            {t('Документация', 'Documentation')}
          </Link>
        </div>
      </div>
      <Landscape />
    </section>
  );
}

function Packages({ lang }: LocalizedProps) {
  const t = translate(lang);
  return (
    <section className='block' id='packages'>
      <div className='heading'>
        <h2>{t('Пакеты', 'Packages')}</h2>
        <a className='more' href='https://github.com/orgs/siberiacancode/repositories'>
          {t('Все репозитории', 'All repositories')}
          <Icon name='arrow' />
        </a>
      </div>
      <div className='bento'>
        {PACKAGES.map((item) => (
          <Link key={item.id} className='card' href={item.href}>
            <Logo name={item.logo} />
            {item.id === 'reactuse' && <Usage lang={lang} />}
            <div>
              <h3>{item.name}</h3>
              <p>{item.summary[lang]}</p>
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

function Products({ lang }: LocalizedProps) {
  const t = translate(lang);
  return (
    <section className='block' id='products'>
      <div className='heading'>
        <h2>{t('Продукты', 'Products')}</h2>
      </div>
      <div className='products'>
        {PRODUCTS.map((item) => (
          <a key={item.href} className='card' href={item.href}>
            <Icon className='out' name='arrow' />
            <Logo name={item.logo} />
            <div>
              <h3>{item.name}</h3>
              <p>{item.summary[lang]}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Sponsorship({ lang }: LocalizedProps) {
  const t = translate(lang);
  return (
    <section id='sponsors'>
      <div>
        <h2>{t('Поддержите разработку', 'Support our work')}</h2>
        <p>
          {t(
            'Если наши библиотеки экономят вам время, поддержите нас на Boosty. Так мы сможем чаще выпускать обновления и добавлять примеры в документацию.',
            'If our libraries save you time, support us on Boosty. Your contribution helps us ship updates and add examples to the docs.'
          )}
        </p>
        <a className='btn' href='https://boosty.to/siberiacancode'>
          {t('Поддержать на Boosty', 'Support us on Boosty')}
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

export function Landing({ lang }: LocalizedProps) {
  return (
    <div className='site'>
      <div className='frame'>
        <main id='main'>
          <Hero lang={lang} />
          <div aria-hidden='true' className='ribbon' />
          <Packages lang={lang} />
          <Skills lang={lang} />
          <Products lang={lang} />
          <section className='block' id='blog'>
            <Blog lang={lang} />
          </section>
          <Sponsorship lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </div>
  );
}
