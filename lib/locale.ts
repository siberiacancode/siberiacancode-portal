export type Locale = 'en' | 'ru';

export function localized(path: string, locale: string) {
  return locale === 'ru' && path.startsWith('/') && !/^\/ru(?:\/|$)/.test(path)
    ? `/ru${path}`
    : path;
}
