'use client';
import { SidebarTabsDropdown } from 'fumadocs-ui/components/sidebar/tabs/dropdown';
import { Boxes, Layers, Package, Sparkles } from 'lucide-react';

import { FRAMEWORKS, PACKAGES } from '@/lib/catalog';

import { Icon } from './Icon';
import { ReactIcon, VueIcon } from './recaptcha';

const documents = [
  { title: 'All packages', url: '/docs/', props: { className: 'doc-option' }, icon: <Boxes /> },
  ...PACKAGES.map(({ name, href, logo }) => ({
    title: name,
    url: href,
    icon: <Icon className='package-mark' name={logo} />,
    props: { className: 'doc-option' }
  })),
  {
    title: 'Agent skills',
    url: '/docs/skills/',
    props: { className: 'doc-option' },
    icon: <Sparkles />
  }
];
const frameworkIcons = new Map([
  ['overview', <Layers key='overview' />],
  ['core', <Package key='core' />],
  ['react', <ReactIcon key='react' />],
  ['vue', <VueIcon key='vue' />]
]);
const frameworks = FRAMEWORKS.map(({ id, name, href }) => ({
  title: name,
  url: href,
  props: { className: 'doc-option' },
  icon: frameworkIcons.get(id)
}));

interface DocSelectorsProps {
  framework?: string;
}
export function DocSelectors({ framework }: DocSelectorsProps) {
  return (
    <div className='doc-pickers'>
      <SidebarTabsDropdown aria-label='Choose package' className='doc-picker' options={documents} />
      {framework && (
        <SidebarTabsDropdown
          aria-label='Choose framework'
          className='doc-picker'
          options={frameworks}
        />
      )}
    </div>
  );
}
