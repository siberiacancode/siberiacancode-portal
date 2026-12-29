import { findNeighbour } from 'fumadocs-core/page-tree';
import * as Twoslash from 'fumadocs-twoslash/ui';
import * as Tabs from 'fumadocs-ui/components/tabs';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { ExternalLink, MessageSquare } from 'lucide-react';

import type { Locale } from '@/lib/locale';
import type { source } from '@/lib/source';

import { PACKAGES } from '@/lib/catalog';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';
import { pageMarkdown } from '@/lib/markdown';
import { sectionFor, sectionTree } from '@/lib/navigation';

import { DocActions } from './DocActions';
import { DocSelectors } from './DocControls';
import { InstallTab } from './InstallTab';

function PackageCards({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <defaultMdxComponents.Cards>
      {PACKAGES.map((item) => (
        <defaultMdxComponents.Card
          key={item.id}
          external={item.href.startsWith('https:')}
          href={localized(item.href, locale)}
          title={item.name}
        >
          {intl.formatMessage({ id: item.summaryId })}
        </defaultMdxComponents.Card>
      ))}
    </defaultMdxComponents.Cards>
  );
}

function RussianPackageCards() {
  return <PackageCards locale='ru' />;
}
interface DocumentationProps {
  locale?: Locale;
  page: ReturnType<typeof source.getPages>[number];
}

function PageLinks({ page, locale = 'en' }: DocumentationProps) {
  const intl = getIntl(locale);
  const slug = page.slugs[0];
  const projects: Record<string, string> = {
    'google-recaptcha': 'google-recaptcha',
    apicraft: 'core/tree/main/packages/apicraft',
    design: 'core/tree/main/packages/design',
    fetches: 'core/tree/main/packages/fetches',
    frost: 'core/tree/main/packages/frost',
    webcam: 'webcam',
    skills: 'agent-skills'
  };
  const github = 'https://github.com/siberiacancode/';
  const feedback = `mailto:siberiacancode@gmail.com?subject=${encodeURIComponent(`Docs feedback: ${page.url}`)}`;
  return (
    <div className='doc-links'>
      <a href={feedback}>
        <MessageSquare />
        {intl.formatMessage({ id: 'docs.feedback' })}
      </a>
      <a href={github + (projects[slug] ?? '')}>
        <ExternalLink />
        {intl.formatMessage({ id: 'docs.github' })}
      </a>
    </div>
  );
}

export async function Documentation({ page, locale = 'en' }: DocumentationProps) {
  const MDX = page.data.body;
  const section = sectionFor(page.slugs, locale);
  const tree = sectionTree(section);
  const { previous, next } = findNeighbour(tree, page.url);
  const markdown = await pageMarkdown(page);
  return (
    <DocsLayout
      sidebar={{
        collapsible: false,
        banner: <DocSelectors framework={section.framework} />
      }}
      containerProps={{ className: 'docs-layout' }}
      nav={{ title: section.title, url: localized(section.href, locale) }}
      searchToggle={{ enabled: false }}
      tabs={false}
      themeSwitch={{ enabled: false }}
      tree={tree}
    >
      <DocsPage
        tableOfContent={{
          single: true,
          footer: page.data.toc.length ? <PageLinks locale={locale} page={page} /> : undefined
        }}
        breadcrumb={{ enabled: false }}
        full={page.data.full}
        toc={page.data.toc}
      >
        <div className='article-heading'>
          <DocsTitle className={page.slugs.includes('references') ? 'api-title' : undefined}>
            {page.data.title.split(/(?<=[a-z])(?=[A-Z])/).map((part, i) => (
              <span key={i}>
                {i > 0 && <wbr />}
                {part}
              </span>
            ))}
          </DocsTitle>
          <DocActions
            markdown={markdown}
            next={next?.url}
            path={page.url}
            previous={previous?.url}
            title={page.data.title}
          />
        </div>
        {page.data.description && <DocsDescription>{page.data.description}</DocsDescription>}
        <DocsBody>
          <MDX
            components={{
              ...defaultMdxComponents,
              ...Twoslash,
              ...Tabs,
              CodeBlockTabsTrigger: InstallTab,
              PackageCards: locale === 'ru' ? RussianPackageCards : PackageCards
            }}
          />
        </DocsBody>
      </DocsPage>
    </DocsLayout>
  );
}
