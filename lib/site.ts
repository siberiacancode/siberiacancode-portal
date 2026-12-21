export const SITE_URL = 'https://siberiacancode.dev';
export const SITE_NAME = 'SiberiaCanCode';

export const HOME_PREVIEW = {
  title: 'Tools for engineers',
  description: 'Open-source libraries, agent skills and apps built in Siberia.'
};

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).href;
}

export function directoryUrl(path: string) {
  return path.startsWith('https:') || path.endsWith('/') ? path : `${path}/`;
}
