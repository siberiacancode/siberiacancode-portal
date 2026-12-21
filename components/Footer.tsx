import Link from 'next/link';

import { PACKAGES } from '@/lib/catalog';
import { intl } from '@/lib/intl';

export function Footer() {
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
          <a className='brand' href='/'>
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
            <Link key={item.id} href={item.href}>
              {item.id}
            </Link>
          ))}
        </div>
        <div className='footer-list'>
          <h2>{intl.formatMessage({ id: 'footer.resources' })}</h2>
          <Link href='/docs/'>{intl.formatMessage({ id: 'nav.documentation' })}</Link>
          <Link href='/docs/skills/'>{intl.formatMessage({ id: 'nav.agentSkills' })}</Link>
          <a href={'/#products'}>{intl.formatMessage({ id: 'nav.apps' })}</a>
          <a href='/blog/'>{intl.formatMessage({ id: 'nav.blog' })}</a>
          <a href={'/#sponsors'}>{intl.formatMessage({ id: 'nav.sponsorship' })}</a>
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
