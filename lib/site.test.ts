import { expect, it } from 'vitest';

import { absoluteUrl, directoryUrl, SITE_URL } from './site';

it('builds a canonical URL for a nested static page', () => {
  expect(absoluteUrl(directoryUrl('/en/blog'))).toBe(`${SITE_URL}/en/blog/`);
});

it.each(['/', '/docs/', 'https://reactuse.org'])('preserves %s', (url) => {
  expect(directoryUrl(url)).toBe(url);
});
