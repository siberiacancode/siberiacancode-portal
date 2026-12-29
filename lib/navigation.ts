import type { Folder, Node, Root } from 'fumadocs-core/page-tree';

import type { Locale } from '@/lib/locale';

import { localized } from '@/lib/locale';

import { FRAMEWORKS, PACKAGES } from './catalog';
import { getIntl } from './intl';
import { russianSource, source } from './source';

export function sectionFor(slugs: string[], locale: Locale = 'en') {
  const intl = getIntl(locale);
  const id = slugs[0];
  const tool = PACKAGES.find((item) => item.id === id);
  const framework =
    id === 'google-recaptcha'
      ? (FRAMEWORKS.find((item) => item.id === slugs[1]) ?? FRAMEWORKS[0])
      : undefined;
  return {
    id,
    locale,
    title:
      tool?.name ??
      (id === 'skills'
        ? intl.formatMessage({ id: 'nav.agentSkills' })
        : intl.formatMessage({ id: 'nav.documentation' })),
    framework:
      framework?.id === 'overview' ? intl.formatMessage({ id: 'docs.overview' }) : framework?.name,
    href: framework?.href ?? tool?.href ?? '/docs/'
  };
}

function groupPages(items: Node[], locale: Locale) {
  const intl = getIntl(locale);
  const groups: Folder[] = [];
  for (const item of items) {
    if (item.type === 'separator') {
      groups.push({ type: 'folder', name: item.name, defaultOpen: true, children: [] });
      continue;
    }
    if (!groups.length)
      groups.push({
        type: 'folder',
        name: intl.formatMessage({ id: 'docs.gettingStarted' }),
        defaultOpen: true,
        children: []
      });
    groups[groups.length - 1].children.push(item);
  }
  return groups.filter((group) => group.children.length);
}

export function sectionTree(section: ReturnType<typeof sectionFor>): Root {
  const { locale } = section;
  const intl = getIntl(locale);
  const tree = (locale === 'ru' ? russianSource : source).getPageTree();
  if (section.href === '/docs/') {
    return {
      name: intl.formatMessage({ id: 'nav.documentation' }),
      children: groupPages(
        [
          {
            type: 'page',
            name: intl.formatMessage({ id: 'docs.introduction' }),
            url: localized('/docs', locale)
          },
          {
            type: 'page',
            name: intl.formatMessage({ id: 'nav.agentSkills' }),
            url: localized('/docs/skills', locale)
          },
          { type: 'separator', name: intl.formatMessage({ id: 'nav.packages' }) },
          ...PACKAGES.map((item) => ({
            type: 'page' as const,
            name: item.name,
            url: localized(item.href, locale).replace(/\/$/, ''),
            external: item.href.startsWith('https:')
          }))
        ],
        locale
      )
    };
  }
  let nodes = tree.children;
  for (const slug of section.href.split('/').slice(2, -1)) {
    const folder = nodes.find(
      (item): item is Folder =>
        item.type === 'folder' && item.$ref?.folder.split('/').at(-1) === slug
    );
    if (!folder) throw new Error(`Missing documentation folder: ${slug}`);
    nodes = folder.index ? [folder.index, ...folder.children] : folder.children;
  }
  const pages = nodes
    .filter((item) => section.id === 'apicraft' || item.type !== 'folder')
    .map((item) => {
      if (
        item.type === 'page' &&
        `${item.url}/` === localized(section.href, locale) &&
        item.name === section.title
      )
        return { ...item, name: intl.formatMessage({ id: 'docs.introduction' }) };
      return item;
    });
  return { name: section.title, children: groupPages(pages, locale) };
}
