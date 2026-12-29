'use client';
import type { ReactNode } from 'react';

import * as Menu from '@radix-ui/react-navigation-menu';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import { PACKAGES, PRODUCTS, SKILLS } from '@/lib/catalog';
import { localized } from '@/lib/locale';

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

interface HeaderProps {
  blog: ReactNode;
}
export function LanguageSwitch() {
  const intl = useIntl();
  const path = usePathname();
  const target = intl.locale === 'ru' ? 'en' : 'ru';
  const href = target === 'en' ? path.slice(3) || '/' : `/ru${path}`;
  return (
    <a
      aria-label={intl.formatMessage({ id: 'nav.switchLanguage' })}
      className='language-switch'
      href={href}
      hrefLang={target}
      lang={target}
      onClick={(event) => {
        event.currentTarget.href = href + location.search + location.hash;
      }}
    >
      {target.toUpperCase()}
    </a>
  );
}
export function ThemeToggle() {
  const intl = useIntl();
  const theme = useTheme();
  return (
    <button
      aria-label={intl.formatMessage({ id: 'nav.toggleTheme' })}
      className='theme'
      onClick={() => theme.setTheme(theme.resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Icon className='sun' name='sun' />
      <Icon className='moon' name='moon' />
    </button>
  );
}

export function Header({ blog }: HeaderProps) {
  const intl = useIntl();
  const path = usePathname().replace(/^\/ru(?=\/|$)/, '') || '/';
  const nav = useNavigation();
  const search = useSearchContext();
  if (path === '/design' || path.startsWith('/design/')) return null;

  const groups = [
    {
      id: 'packages',
      label: intl.formatMessage({ id: 'nav.packages' }),
      title: intl.formatMessage({ id: 'nav.allPackages' }),
      href: '/#packages',
      items: PACKAGES
    },
    {
      id: 'skills',
      label: intl.formatMessage({ id: 'nav.skills' }),
      title: intl.formatMessage({ id: 'nav.installSkills' }),
      href: '/docs/skills/',
      items: SKILLS
    },
    {
      id: 'products',
      label: intl.formatMessage({ id: 'nav.products' }),
      title: intl.formatMessage({ id: 'nav.allProducts' }),
      href: '/#products',
      items: PRODUCTS
    },
    { id: 'blog', label: intl.formatMessage({ id: 'nav.blog' }) }
  ];
  const isDocs = path.startsWith('/docs');
  const docsLink = (
    <Menu.Item>
      <Menu.Link asChild>
        <Link
          aria-current={isDocs ? 'location' : undefined}
          className='docs-link'
          href={localized('/docs/', intl.locale)}
        >
          {intl.formatMessage({ id: 'nav.docs' })}
        </Link>
      </Menu.Link>
    </Menu.Item>
  );
  const searchText = intl.formatMessage({ id: 'nav.search' });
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
            {intl.formatMessage({ id: 'nav.skip' })}
          </a>
        )}
        <Link className='brand' href={localized('/', intl.locale)}>
          <Icon name='mount' />
          siberiacancode
        </Link>
        <Menu.Root
          aria-label={intl.formatMessage({ id: 'nav.sections' })}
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
                    group.id === 'blog' && path.startsWith('/blog/') ? 'location' : undefined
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
                        <Link href={localized(group.href, intl.locale)}>
                          {group.title}
                          <Icon name='arrow' />
                        </Link>
                      </Menu.Link>
                      <div className='panelitems'>
                        {group.items.map((item) => {
                          const ItemLink = item.href.startsWith('https://') ? 'a' : Link;
                          return (
                            <Menu.Link asChild key={item.name}>
                              <ItemLink href={localized(item.href, intl.locale)}>
                                {'logo' in item && <Logo name={item.logo} />}
                                <div>
                                  {item.name}
                                  <span>{intl.formatMessage({ id: item.summaryId })}</span>
                                </div>
                              </ItemLink>
                            </Menu.Link>
                          );
                        })}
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
                <span>{intl.formatMessage({ id: 'nav.searchPlaceholder' })}</span>
                <kbd>
                  {search.hotKey.map((key, i) => (
                    <span key={i}>{key.display}</span>
                  ))}
                </kbd>
              </>
            )}
          </button>
          <LanguageSwitch />
          <ThemeToggle />
          <a aria-label='GitHub' className='github' href='https://github.com/siberiacancode'>
            <Icon name='git' />
          </a>
          <button
            aria-controls='nav'
            aria-expanded={nav.mobile}
            aria-label={intl.formatMessage({ id: 'nav.menu' })}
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
