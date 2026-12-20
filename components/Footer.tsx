import Link from 'next/link';

import type { LocalizedProps } from '@/lib/i18n';

import { PACKAGES } from '@/lib/catalog';
import { home, translate } from '@/lib/i18n';

export function Footer({ lang }: LocalizedProps) {
  const base = home(lang);
  const t = translate(lang);
  return (
    <footer>
      <div className='join'>
        <h2>{t('Создавайте с нами.', 'Build with us.')}</h2>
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
          <a className='brand' href={base}>
            siberiacancode
          </a>
          <a className='license' href='https://github.com/siberiacancode/core/blob/main/LICENSE'>
            {t('Лицензия MIT', 'MIT licensed.')}
          </a>
          <span>© {new Date().getFullYear()} siberiacancode</span>
        </div>
        <div className='footer-list'>
          <h2>{t('Пакеты', 'Packages')}</h2>
          {PACKAGES.map((item) => (
            <Link key={item.id} href={item.href}>
              {item.id === 'mock-config' ? 'mock-config-server' : item.id}
            </Link>
          ))}
        </div>
        <div className='footer-list'>
          <h2>{t('Ресурсы', 'Resources')}</h2>
          <Link href='/docs/'>{t('Документация', 'Documentation')}</Link>
          <Link href='/docs/skills/'>{t('Скиллы для агентов', 'Agent skills')}</Link>
          <a href={`${base}#products`}>{t('Приложения', 'Apps')}</a>
          <a href={`${base}blog/`}>{t('Блог', 'Blog')}</a>
          <a href={`${base}#sponsors`}>{t('Спонсорство', 'Sponsorship')}</a>
        </div>
        <div className='footer-list'>
          <h2>{t('Контакты', 'Contact')}</h2>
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
