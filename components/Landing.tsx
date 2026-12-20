import Link from 'next/link';

import { PACKAGES, PRODUCTS } from '@/lib/catalog';
import { getReactUseStats } from '@/lib/reactuse';

import { Blog } from './Blog';
import { Footer } from './Footer';
import { Icon, Logo } from './Icon';
import { Landscape } from './Landscape';
import { Skills } from './Skills';
import { Usage } from './Usage';

function Hero() {
  return (
    <section className='hero'>
      <div className='intro'>
        <h1>
          Tools for
          <br />
          the frontend
        </h1>
        <p>Open-source libraries, agent skills and apps built by developers from Siberia.</p>
        <div className='actions'>
          <a className='btn primary' href='#packages'>
            Browse packages
            <Icon name='down' />
          </a>
          <Link className='btn' href='/docs/'>
            <Icon name='book' />
            Documentation
          </Link>
        </div>
      </div>
      <Landscape />
    </section>
  );
}

async function Packages() {
  const stats = await getReactUseStats(AbortSignal.timeout(5000));
  return (
    <section className='block' id='packages'>
      <div className='heading'>
        <h2>Packages</h2>
        <a className='more' href='https://github.com/orgs/siberiacancode/repositories'>
          All repositories
          <Icon name='arrow' />
        </a>
      </div>
      <div className='bento'>
        {PACKAGES.map((item) => (
          <Link key={item.id} className='card' href={item.href}>
            <Logo name={item.logo} />
            {item.id === 'reactuse' && <Usage initial={stats} />}
            <div>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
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

function Products() {
  return (
    <section className='block' id='products'>
      <div className='heading'>
        <h2>Products</h2>
      </div>
      <div className='products'>
        {PRODUCTS.map((item) => (
          <a key={item.href} className='card' href={item.href}>
            <Icon className='out' name='arrow' />
            <Logo name={item.logo} />
            <div>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Sponsorship() {
  return (
    <section id='sponsors'>
      <div>
        <h2>Support our work</h2>
        <p>
          If our libraries save you time, support us on Boosty. Your contribution helps us ship
          updates and add examples to the docs.
        </p>
        <a className='btn' href='https://boosty.to/siberiacancode'>
          <Icon name='boosty' />
          Support us on Boosty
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

export function Landing() {
  return (
    <div className='site'>
      <div className='frame'>
        <main id='main'>
          <Hero />
          <div aria-hidden='true' className='ribbon' />
          <Packages />
          <Skills />
          <Products />
          <section className='block' id='blog'>
            <Blog />
          </section>
          <Sponsorship />
        </main>
        <Footer />
      </div>
    </div>
  );
}
