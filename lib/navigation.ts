import type { Folder, Node, Root } from 'fumadocs-core/page-tree';

import { FRAMEWORKS, PACKAGES } from './catalog';
import { source } from './source';

export function sectionFor(slugs: string[]) {
  const id = slugs[0];
  const tool = PACKAGES.find((item) => item.id === id);
  const framework =
    id === 'google-recaptcha'
      ? (FRAMEWORKS.find((item) => item.id === slugs[1]) ?? FRAMEWORKS[0])
      : undefined;
  return {
    id,
    title: tool?.name ?? (id === 'skills' ? 'Agent skills' : 'Documentation'),
    framework: framework?.name,
    href: framework?.href ?? tool?.href ?? '/docs/'
  };
}

function groupPages(items: Node[]) {
  const groups: Folder[] = [];
  for (const item of items) {
    if (item.type === 'separator') {
      groups.push({ type: 'folder', name: item.name, defaultOpen: true, children: [] });
      continue;
    }
    if (!groups.length)
      groups.push({ type: 'folder', name: 'Getting started', defaultOpen: true, children: [] });
    groups[groups.length - 1].children.push(item);
  }
  return groups.filter((group) => group.children.length);
}

export function sectionTree(section: ReturnType<typeof sectionFor>): Root {
  const tree = source.getPageTree();
  if (section.href === '/docs/') {
    return {
      name: 'Documentation',
      children: groupPages([
        { type: 'page', name: 'Introduction', url: '/docs' },
        { type: 'page', name: 'Agent skills', url: '/docs/skills' },
        { type: 'separator', name: 'Packages' },
        ...PACKAGES.map((item) => ({
          type: 'page' as const,
          name: item.name,
          url: item.href.replace(/\/$/, ''),
          external: item.href.startsWith('https:')
        }))
      ])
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
    .filter((item) => item.type !== 'folder')
    .map((item) => {
      if (item.type === 'page' && `${item.url}/` === section.href && item.name === section.title)
        return { ...item, name: 'Introduction' };
      return item;
    });
  return { name: section.title, children: groupPages(pages) };
}
