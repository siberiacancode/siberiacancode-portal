'use client';

import type { ReactNode } from 'react';

import * as Menu from '@radix-ui/react-navigation-menu';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import type { LocalizedProps } from '@/lib/i18n';

import { PACKAGES, PRODUCTS, SKILLS } from '@/lib/catalog';
import { home, translate } from '@/lib/i18n';

import { Icon, Logo } from './Icon';

function useNavigation() {
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState('');
  const [mobile, setMobile] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 990px)');
    const update = () => {
      setCompact(query.matches);
      setMobile(false);
      setActive('');
    };
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const close = () => {
    setActive('');
    setMobile(false);
  };
  useEffect(() => {
    if (!mobile) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (active) {
        setActive('');
        header.current?.querySelector<HTMLButtonElement>('nav button[aria-expanded=true]')?.focus();
      } else {
        close();
        header.current?.querySelector<HTMLButtonElement>('.menu')?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [active, mobile]);
  return {
    header,
    active,
    mobile,
    close,
    compact,
    setActive,
    toggleMenu: () => {
      setActive('');
      setMobile(!mobile);
    }
  };
}

interface HeaderProps extends LocalizedProps {
  blog: ReactNode;
}
export function Header({ lang, blog }: HeaderProps) {
  const t = translate(lang);
  const base = home(lang);
  const path = usePathname();
  const nav = useNavigation();
  const search = useSearchContext();
  const theme = useTheme();
  const groups = [
    {
      id: 'packages',
      label: t('Пакеты', 'Packages'),
      title: t('Все пакеты', 'All packages'),
      href: `${base}#packages`,
      items: PACKAGES
    },
    {
      id: 'skills',
      label: t('Скиллы', 'Skills'),
      title: t('Установка скиллов', 'Install skills'),
      href: '/docs/skills/',
      items: SKILLS
    },
    {
      id: 'products',
      label: t('Продукты', 'Products'),
      title: t('Все продукты', 'All products'),
      href: `${base}#products`,
      items: PRODUCTS
    },
    { id: 'blog', label: t('Блог', 'Blog') }
  ];
  const isDocs = path.startsWith('/docs');
  const isPost = /^\/en\/blog\/[^/]+/.test(path);
  const langPath = lang === 'ru' ? `/en${path}` : path.replace(/^\/en(\/|$)/, '/');
  const docsLink = (
    <Menu.Item>
      <Menu.Link asChild>
        <Link aria-current={isDocs ? 'location' : undefined} className='docs-link' href='/docs/'>
          {t('Документация', 'Docs')}
        </Link>
      </Menu.Link>
    </Menu.Item>
  );
  const searchText = `${t('Поиск', 'Search')} (Ctrl / ⌘ K)`;
  return (
    <div className={isDocs ? 'site topbar docs-bar' : 'site topbar'}>
      <header
        ref={nav.header}
        className='frame'
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) nav.close();
        }}
      >
        {!isDocs && (
          <a className='skip' href='#main'>
            {t('К содержанию', 'Skip to content')}
          </a>
        )}
        <Link className='brand' href={base}>
          <Icon name='mount' />
          siberiacancode
        </Link>
        <Menu.Root
          aria-label={t('Разделы', 'Sections')}
          className={nav.mobile ? 'open' : ''}
          delayDuration={100}
          id='nav'
          orientation={nav.compact ? 'vertical' : 'horizontal'}
          skipDelayDuration={350}
          value={nav.active}
          onValueChange={nav.setActive}
        >
          <Menu.List className='nav-list'>
            {isDocs && docsLink}
            {groups.map((group) => (
              <Menu.Item key={group.id} value={group.id}>
                <Menu.Trigger
                  aria-current={
                    group.id === 'blog' && path.startsWith(`${base}blog/`) ? 'location' : undefined
                  }
                  onPointerLeave={(event) => {
                    if (nav.compact) event.preventDefault();
                  }}
                  onPointerMove={(event) => {
                    if (nav.compact) event.preventDefault();
                  }}
                >
                  {group.label}
                  <Icon name='chevron' />
                </Menu.Trigger>
                <Menu.Content className={`panel panel-${group.id}`}>
                  {group.items ? (
                    <>
                      <Menu.Link asChild>
                        <Link href={group.href}>
                          {group.title}
                          <Icon name='arrow' />
                        </Link>
                      </Menu.Link>
                      <div className='panelitems'>
                        {group.items.map((item) => (
                          <Menu.Link asChild key={item.name}>
                            <Link href={item.href}>
                              {'logo' in item && <Logo name={item.logo} />}
                              <div>
                                {item.name}
                                <span>{item.summary[lang]}</span>
                              </div>
                            </Link>
                          </Menu.Link>
                        ))}
                      </div>
                    </>
                  ) : (
                    blog
                  )}
                </Menu.Content>
              </Menu.Item>
            ))}
            {!isDocs && docsLink}
          </Menu.List>
          {!nav.compact && (
            <div className='nav-anchor'>
              <Menu.Viewport className='nav-viewport' />
            </div>
          )}
        </Menu.Root>
        <div className='tools'>
          <button
            aria-haspopup='dialog'
            aria-label={searchText}
            className='search'
            title={searchText}
            onClick={() => {
              nav.close();
              search.setOpenSearch(true);
            }}
          >
            <Icon name='lens' />
            {isDocs && (
              <>
                <span>Search...</span>
                <kbd>
                  {search.hotKey.map((key, i) => (
                    <span key={i}>{key.display}</span>
                  ))}
                </kbd>
              </>
            )}
          </button>
          {!isDocs && !isPost && (
            <a
              aria-label={t('Switch to English', 'Переключить на русский')}
              className='lang'
              href={langPath}
              hrefLang={t('en', 'ru')}
              onClick={(event) => {
                event.currentTarget.hash = window.location.hash;
              }}
            >
              {t('EN', 'RU')}
            </a>
          )}
          <button
            aria-label={t('Сменить тему', 'Toggle theme')}
            className='theme'
            onClick={() => theme.setTheme(theme.resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            <Icon className='sun' name='sun' />
            <Icon className='moon' name='moon' />
          </button>
          <a aria-label='GitHub' className='github' href='https://github.com/siberiacancode'>
            <Icon name='git' />
          </a>
          <button
            aria-controls='nav'
            aria-expanded={nav.mobile}
            aria-label={t('Меню', 'Menu')}
            className='menu'
            onClick={nav.toggleMenu}
          >
            <Icon name={nav.mobile ? 'x' : 'hamburger'} />
          </button>
        </div>
      </header>
    </div>
  );
}
