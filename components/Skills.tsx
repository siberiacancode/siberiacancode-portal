'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import type { LocalizedProps } from '@/lib/i18n';

import { AGENTS, SKILLS } from '@/lib/catalog';
import { translate } from '@/lib/i18n';
import { animateStar } from '@/lib/star';

import { Icon } from './Icon';

const COMMAND = 'npx skills add siberiacancode/agent-skills';

function Star({ lang }: LocalizedProps) {
  const t = translate(lang);
  const canvas = useRef<HTMLCanvasElement>(null);
  const animation = useRef<ReturnType<typeof animateStar>>(undefined);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!canvas.current) return;
    animation.current = animateStar(canvas.current);
    return () => animation.current?.dispose();
  }, []);
  const title = paused
    ? t('Продолжить анимацию', 'Resume animation')
    : t('Приостановить анимацию', 'Pause animation');
  return (
    <div className='skill-art'>
      <div className='skill-visual'>
        <canvas ref={canvas} aria-hidden='true' height='960' id='bloom' width='1120' />
        <button
          aria-label={title}
          className='bloom-toggle'
          title={title}
          type='button'
          onClick={() => {
            animation.current?.setPaused(!paused);
            setPaused(!paused);
          }}
        >
          <Icon name={paused ? 'play' : 'pause'} />
        </button>
      </div>
    </div>
  );
}

function Installation({ lang }: LocalizedProps) {
  const t = translate(lang);
  const [status, setStatus] = useState<'copied' | 'error' | 'idle'>('idle');
  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(setStatus, 2500, 'idle');
    return () => clearTimeout(timer);
  }, [status]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
  }
  return (
    <div className='install'>
      <div className='row'>
        <ul aria-label={t('Поддерживаемые агенты', 'Supported agents')} className='agents'>
          {AGENTS.map(([id, name]) => (
            <li key={id} aria-label={name} title={name}>
              <Icon name={`agent-${id}`} />
            </li>
          ))}
        </ul>
        <a className='more' href='https://skills.sh/siberiacancode/agent-skills'>
          skills.sh
          <Icon name='arrow' />
        </a>
      </div>
      <button aria-label={t('Скопировать команду', 'Copy command')} className='copy' onClick={copy}>
        <code>{COMMAND}</code>
        <Icon name={status === 'copied' ? 'check' : 'clone'} />
      </button>
      <span className={status === 'error' ? 'block p-3' : 'sr-only'} role='status'>
        {status === 'copied'
          ? t('Скопировано', 'Copied')
          : status === 'error'
            ? t('Выделите и скопируйте команду вручную.', 'Select and copy the command manually.')
            : ''}
      </span>
    </div>
  );
}

export function Skills({ lang }: LocalizedProps) {
  const t = translate(lang);
  return (
    <section id='skills'>
      <div className='skill-panel'>
        <div className='content'>
          <div className='text'>
            <h2>
              {t('Скиллы для агентов.', 'Agent skills.')}
              <span>{t('Ваш стек под рукой.', 'Your AI knows your stack.')}</span>
            </h2>
            <p>
              <Link href='/docs/skills/'>{t('Инструкции для агента', 'Project instructions')}</Link>
              {t(
                ' помогают выбрать готовый хук из React Use, уточнить задачу и проверить интерфейс.',
                ' help your agent choose a React Use hook, clarify requirements and review your interface.'
              )}
            </p>
            <ol className='skill-list'>
              {SKILLS.map((skill, i) => (
                <li key={skill.name}>
                  <span>0{i + 1}</span>
                  {skill.summary[lang]}
                </li>
              ))}
            </ol>
          </div>
          <Installation lang={lang} />
        </div>
        <Star lang={lang} />
      </div>
    </section>
  );
}
