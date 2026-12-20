import { expect, it } from 'vitest';

import { absoluteUrl, directoryUrl, SITE_URL } from './site';

it('builds a canonical URL for a nested static page', () => {
  expect(absoluteUrl(directoryUrl('/blog'))).toBe(`${SITE_URL}/blog/`);
});

it.each(['/', '/docs/', 'https://reactuse.org'])('preserves %s', (url) => {
  expect(directoryUrl(url)).toBe(url);
});
