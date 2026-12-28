import Link from 'next/link';

import type { Locale } from '@/lib/locale';

import { LanguageSwitch, ThemeToggle } from '@/components/Header';
import { Icon } from '@/components/Icon';
import { Landscape } from '@/components/Landscape';
import { localized } from '@/lib/locale';

import styles from './design.module.css';

function Cursor({ name }: { name: string }) {
  return (
    <span
      aria-hidden='true'
      className={styles.cursor}
      data-design-layer={`Cursor · ${name}`}
      data-design-surface=''
    >
      <svg viewBox='0 0 32 34'>
        <path d='M2 2L29 21L16 22L10 32Z' fill='currentColor' stroke='white' strokeWidth='2' />
      </svg>
      <span>{name}</span>
    </span>
  );
}

function Canvas() {
  return (
    <div aria-hidden='true' className={styles.art} data-design-layer='Canvas'>
      <div
        className={`${styles.palette} ${styles.selection}`}
        data-design-layer='Palette'
        data-design-surface=''
      >
        <i />
        <i />
        <i />
      </div>
      <div
        className={`${styles.wave} ${styles.selection}`}
        data-design-layer='Wave'
        data-design-surface=''
      />
      <div
        className={`${styles.photo} ${styles.selection}`}
        data-design-layer='Mountains'
        data-design-surface=''
      >
        <Landscape />
      </div>
      <div className={styles.star} data-design-layer='Star' data-design-surface='' />
      <svg
        className={styles.arrow}
        data-design-layer='Top arrow'
        data-design-surface=''
        viewBox='0 0 200 110'
      >
        <path d='M3 16C65 13 145 63 119 14C95 -26 26 54 105 53Q161 52 193 102M174 96L193 102L191 82' />
      </svg>
      <svg
        className={styles.arc}
        data-design-layer='Bottom arrow'
        data-design-surface=''
        viewBox='0 0 200 100'
      >
        <path d='M196 82Q69 109 9 6L6 25M9 6L28 12' />
      </svg>
    </div>
  );
}

function Formats() {
  return (
    <div className={styles.formats} data-design-layer='Formats'>
      <svg aria-label='React' role='img' viewBox='-12 -12 24 24'>
        <circle fill='currentColor' r='2' />
        {[0, 60, 120].map((angle) => (
          <ellipse key={angle} rx='11' ry='4.4' transform={`rotate(${angle})`} />
        ))}
      </svg>
      <svg aria-label='Vue' role='img' viewBox='0 0 24 24'>
        <path d='M0 2h5l7 12L19 2h5L12 23Z' fill='currentColor' />
        <path d='M5 2h4l3 5 3-5h4l-7 12Z' fill='currentColor' opacity='0.55' />
      </svg>
      <svg aria-label='Tailwind CSS' role='img' viewBox='0 0 24 24'>
        <path
          d='M12 5Q7 5 6 10Q8 7 11 9C13 10 14 13 18 13Q23 13 24 8Q22 11 19 9C17 8 16 5 12 5M6 11Q1 11 0 16Q2 13 5 15C7 16 8 19 12 19Q17 19 18 14Q16 17 13 15C11 14 10 11 6 11'
          fill='currentColor'
        />
      </svg>
      <svg aria-label='CSS' role='img' viewBox='0 0 24 24'>
        <path
          d='M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63'
          fill='currentColor'
        />
      </svg>
      <svg aria-label='HTML' role='img' viewBox='0 0 24 24'>
        <path
          d='M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Z'
          fill='currentColor'
        />
        <text
          fill='var(--bg)'
          fontSize='10.5'
          fontWeight='800'
          lengthAdjust='spacingAndGlyphs'
          textLength='19'
          x='2.5'
          y='21.5'
        >
          HTML
        </text>
      </svg>
    </div>
  );
}

export function ProductPage({ locale }: { locale: Locale }) {
  return (
    <div className='site'>
      <header className={styles.header} data-design-layer='Header'>
        <a className='skip' href='#main'>
          {locale === 'ru' ? 'К содержанию' : 'Skip to content'}
        </a>
        <Link aria-label='SiberiaCanCode' className={styles.brand} href={localized('/', locale)}>
          <Icon name='mount' /> <span>siberiacancode</span>
        </Link>
        <div aria-label='Design' className={styles.links} role='navigation'>
          <Link className='btn primary' href={localized('/docs/design/', locale)}>
            <Icon name='book' /> {locale === 'ru' ? 'Документация' : 'Documentation'}
          </Link>
          <div>
            <LanguageSwitch />
            <ThemeToggle />
            <a
              aria-label={locale === 'ru' ? 'Design на GitHub' : 'Design on GitHub'}
              className='github'
              href='https://github.com/siberiacancode/core/tree/main/packages/design'
            >
              <Icon name='git' />
            </a>
          </div>
        </div>
      </header>
      <main id='main'>
        <section className={styles.canvas} data-design-layer='Hero'>
          <Canvas />
          <div className={styles.center} data-design-layer='Content'>
            <div className={styles.title} data-design-layer='Title'>
              <div
                className={`${styles.logo} ${styles.selection}`}
                data-design-layer='Logo'
                data-design-surface=''
              >
                <Icon name='design' />
                <Cursor name={locale === 'ru' ? 'Вы' : 'You'} />
              </div>
              <h1 className={styles.selection}>
                <span aria-hidden='true' className={styles.layer}>
                  T
                </span>
                Design
                <Cursor name={locale === 'ru' ? 'Агент' : 'Agent'} />
              </h1>
            </div>
            <p>
              {locale === 'ru'
                ? 'Локальная Figma для вашего ИИ-агента.'
                : 'A local Figma for your AI agent.'}
            </p>
            <Formats />
            <Link className='btn primary' href={localized('/docs/design/#installation', locale)}>
              {locale === 'ru' ? 'Начать' : 'Get started'} <Icon name='arrow' />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
