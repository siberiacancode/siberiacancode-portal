import Link from 'next/link';

import type { Locale } from '@/lib/locale';

import { PACKAGES } from '@/lib/catalog';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';

export function Footer({ locale = 'en' }: { locale?: Locale }) {
  const intl = getIntl(locale);
  return (
    <footer>
      <div className='join'>
        <h2>{intl.formatMessage({ id: 'footer.join' })}</h2>
        <div className='actions'>
          <a className='btn primary' href='https://t.me/siberiacancode'>
            Telegram
          </a>
          <a className='btn' href='https://github.com/siberiacancode'>
            GitHub
          </a>
        </div>
      </div>
      <div className='footer-body'>
        <div className='footer-intro'>
          <a className='brand' href={localized('/', locale)}>
            siberiacancode
          </a>
          <a className='license' href='https://github.com/siberiacancode/core/blob/main/LICENSE'>
            {intl.formatMessage({ id: 'footer.license' })}
          </a>
          <span>© {new Date().getFullYear()} siberiacancode</span>
        </div>
        <div className='footer-list'>
          <h2>{intl.formatMessage({ id: 'nav.packages' })}</h2>
          {PACKAGES.map((item) => (
            <Link key={item.id} href={localized(item.href, locale)}>
              {item.id}
            </Link>
          ))}
        </div>
        <div className='footer-list'>
          <h2>{intl.formatMessage({ id: 'footer.resources' })}</h2>
          <Link href={localized('/docs/', locale)}>
            {intl.formatMessage({ id: 'nav.documentation' })}
          </Link>
          <Link href={localized('/docs/skills/', locale)}>
            {intl.formatMessage({ id: 'nav.agentSkills' })}
          </Link>
          <a href={localized('/#products', locale)}>{intl.formatMessage({ id: 'nav.apps' })}</a>
          <a href={localized('/blog/', locale)}>{intl.formatMessage({ id: 'nav.blog' })}</a>
          <a href={localized('/#sponsors', locale)}>
            {intl.formatMessage({ id: 'nav.sponsorship' })}
          </a>
        </div>
        <div className='footer-list'>
          <h2>{intl.formatMessage({ id: 'footer.contact' })}</h2>
          <a href='https://github.com/siberiacancode'>GitHub</a>
          <a href='https://t.me/siberiacancode'>Telegram</a>
          <a href='mailto:siberiacancode@gmail.com'>{intl.formatMessage({ id: 'footer.email' })}</a>
          <a href='https://www.youtube.com/@siberiacancode'>YouTube</a>
          <a href='https://www.twitch.tv/siberiacancode'>Twitch</a>
        </div>
      </div>
    </footer>
  );
}
