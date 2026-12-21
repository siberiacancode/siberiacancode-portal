import type { source } from './source';

import { FRAMEWORKS, PACKAGES } from './catalog';
import { intl } from './intl';
import { absoluteUrl, SITE_URL } from './site';

export async function pageMarkdown(page: ReturnType<typeof source.getPages>[number]) {
  const { title, description } = page.data;
  let body = await page.data.getText('processed');
  // Cards are React components, so supply their links for the plain-text version.
  if (page.url === '/docs') {
    const packages = PACKAGES.map(
      (item) =>
        `- [${item.name}](${absoluteUrl(item.href)}) — ${intl.formatMessage({ id: item.summaryId })}`
    ).join('\n');
    body = body.replace('## Agent skills', `${packages}\n\n## Agent skills`);
  }
  if (page.url === '/docs/google-recaptcha') {
    body += `\n\n${FRAMEWORKS.slice(1)
      .map((item) => `- [${item.name}](${absoluteUrl(item.href)})`)
      .join('\n')}`;
  }
  return `${[
    `# ${title}`,
    description,
    body
      .trim()
      .replaceAll('```package-install', '```bash')
      .replaceAll('```tsx twoslash', '```tsx')
      .replaceAll('](/docs/', `](${SITE_URL}/docs/`)
  ]
    .filter(Boolean)
    .join('\n\n')}\n`;
}
