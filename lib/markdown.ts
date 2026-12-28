import { localized } from '@/lib/locale';

import type { source } from './source';

import { FRAMEWORKS, PACKAGES } from './catalog';
import { getIntl } from './intl';
import { absoluteUrl, SITE_URL } from './site';

export async function pageMarkdown(page: ReturnType<typeof source.getPages>[number]) {
  const locale = page.url.startsWith('/ru/') ? 'ru' : 'en';
  const intl = getIntl(locale);
  const path = page.url.replace(/^\/ru\//, '/');
  const { title, description } = page.data;
  let body = await page.data.getText('processed');
  // Cards are React components, so supply their links for the plain-text version.
  if (path === '/docs') {
    const packages = PACKAGES.map(
      (item) =>
        `- [${item.name}](${absoluteUrl(localized(item.href, locale))}) — ${intl.formatMessage({ id: item.summaryId })}`
    ).join('\n');
    const heading = locale === 'ru' ? '## Навыки агентов' : '## Agent skills';
    body = body.replace(heading, `${packages}\n\n${heading}`);
  }
  if (path === '/docs/google-recaptcha') {
    body += `\n\n${FRAMEWORKS.slice(1)
      .map((item) => `- [${item.name}](${absoluteUrl(localized(item.href, locale))})`)
      .join('\n')}`;
  }
  return `${[
    `# ${title}`,
    description,
    body
      .trim()
      .replaceAll('```package-install', '```bash')
      .replaceAll('```tsx twoslash', '```tsx')
      .replaceAll('](/ru/docs/', `](${SITE_URL}/ru/docs/`)
      .replaceAll('](/docs/', `](${SITE_URL}/docs/`)
  ]
    .filter(Boolean)
    .join('\n\n')}\n`;
}
