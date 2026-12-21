import { createIntl, createIntlCache } from 'react-intl/server';

import messages from '@/public/locale/en.json';

export const intlConfig = { locale: 'en', defaultLocale: 'en', messages };
export const intl = createIntl(intlConfig, createIntlCache());
