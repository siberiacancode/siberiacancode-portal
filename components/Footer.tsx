import Link from 'next/link';

import { PACKAGES } from '@/lib/catalog';

export function Footer() {
  return (
    <footer>
      <div className='join'>
        <h2>Build with us.</h2>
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
            MIT licensed.
          </a>
          <span>© {new Date().getFullYear()} siberiacancode</span>
        </div>
        <div className='footer-list'>
          <h2>Packages</h2>
          {PACKAGES.map((item) => (
            <Link key={item.id} href={item.href}>
              {item.id === 'mock-config' ? 'mock-config-server' : item.id}
            </Link>
          ))}
        </div>
        <div className='footer-list'>
          <h2>Resources</h2>
          <Link href='/docs/'>Documentation</Link>
          <Link href='/docs/skills/'>Agent skills</Link>
          <a href={'/#products'}>Apps</a>
          <a href='/blog/'>Blog</a>
          <a href={'/#sponsors'}>Sponsorship</a>
        </div>
        <div className='footer-list'>
          <h2>Contact</h2>
          <a href='https://github.com/siberiacancode'>GitHub</a>
          <a href='https://t.me/siberiacancode'>Telegram</a>
          <a href='mailto:siberiacancode@gmail.com'>Email</a>
          <a href='https://www.youtube.com/@siberiacancode'>YouTube</a>
          <a href='https://www.twitch.tv/siberiacancode'>Twitch</a>
        </div>
      </div>
    </footer>
  );
}
