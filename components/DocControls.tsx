'use client';
import { SidebarTabsDropdown } from 'fumadocs-ui/components/sidebar/tabs/dropdown';
import { Boxes, Layers, Package, Sparkles } from 'lucide-react';
import { useIntl } from 'react-intl';

import { FRAMEWORKS, PACKAGES } from '@/lib/catalog';
import { localized } from '@/lib/locale';

import { Icon } from './Icon';
import { ReactIcon, VueIcon } from './recaptcha';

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
  const intl = useIntl();
  const documents = [
    {
      title: intl.formatMessage({ id: 'nav.allPackages' }),
      url: '/docs/',
      props: { className: 'doc-option' },
      icon: <Boxes />
    },
    ...PACKAGES.map(({ name, href, logo }) => ({
      title: name,
      url: href,
      icon: <Icon className='package-mark' name={logo} />,
      props: { className: 'doc-option' }
    })),
    {
      title: intl.formatMessage({ id: 'nav.agentSkills' }),
      url: '/docs/skills/',
      props: { className: 'doc-option' },
      icon: <Sparkles />
    }
  ];

  return (
    <div className='doc-pickers'>
      <SidebarTabsDropdown
        aria-label={intl.formatMessage({ id: 'docs.choosePackage' })}
        className='doc-picker'
        options={documents.map((item) => ({ ...item, url: localized(item.url, intl.locale) }))}
      />
      {framework && (
        <SidebarTabsDropdown
          options={frameworks.map((item) => ({
            ...item,
            title:
              item.title === 'Overview' ? intl.formatMessage({ id: 'docs.overview' }) : item.title,
            url: localized(item.url, intl.locale)
          }))}
          aria-label={intl.formatMessage({ id: 'docs.chooseFramework' })}
          className='doc-picker'
        />
      )}
    </div>
  );
}
