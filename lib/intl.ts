import { createIntl, createIntlCache } from 'react-intl/server';

import en from '@/lib/messages/en.json';
import ru from '@/lib/messages/ru.json';

import type { Locale } from './locale';

const dictionaries: Record<Locale, typeof en> = { en, ru };
export function intlConfig(locale: Locale) {
  return { locale, defaultLocale: 'en', messages: dictionaries[locale] };
}

const cache = createIntlCache();
export const intl = createIntl(intlConfig('en'), cache);
const russian = createIntl(intlConfig('ru'), cache);
export const getIntl = (locale: Locale) => (locale === 'ru' ? russian : intl);
