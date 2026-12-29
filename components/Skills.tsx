'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import { AGENTS } from '@/lib/catalog';
import { localized } from '@/lib/locale';
import { animateStar } from '@/lib/star';

import { Icon } from './Icon';
import { PlusIcon } from './icons/PlusIcon';
import { Typography } from './Typography';

const SKILL_CATEGORIES = ['skills.workflow', 'skills.libraries', 'skills.practices'] as const;

const COMMAND = 'npx skills add siberiacancode/agent-skills';

function Star() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvasRef.current) return animateStar(canvasRef.current);
  }, []);
  return (
    <div className='skill-art'>
      <div className='skill-visual'>
        <canvas ref={canvasRef} aria-hidden='true' height='960' id='bloom' width='1120' />
      </div>
    </div>
  );
}

function Installation() {
  const intl = useIntl();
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
        <ul aria-label={intl.formatMessage({ id: 'skills.agents' })} className='agents'>
          {AGENTS.map(([id, name]) => (
            <li key={id} aria-label={name} title={name}>
              <Icon name={`agent-${id}`} />
            </li>
          ))}
          <li aria-hidden='true'>
            <PlusIcon />
          </li>
        </ul>
        <a className='more' href='https://skills.sh/siberiacancode/agent-skills'>
          skills.sh
          <Icon name='arrow' />
        </a>
      </div>
      <button
        aria-label={intl.formatMessage({ id: 'action.copyCommand' })}
        className='copy'
        onClick={copy}
      >
        <code>{COMMAND}</code>
        <Icon name={status === 'copied' ? 'check' : 'clone'} />
      </button>
      <span className={status === 'error' ? 'block p-3' : 'sr-only'} role='status'>
        {status === 'copied'
          ? intl.formatMessage({ id: 'action.copied' })
          : status === 'error'
            ? intl.formatMessage({ id: 'action.manualCopy' })
            : ''}
      </span>
    </div>
  );
}

export function Skills() {
  const intl = useIntl();
  return (
    <section id='skills'>
      <div className='skill-panel'>
        <div className='content'>
          <div className='text'>
            <Typography as='h2' variant='callout'>
              {intl.formatMessage({ id: 'skills.title' })}
              <span>{intl.formatMessage({ id: 'skills.tagline' })}</span>
            </Typography>
            <Typography as='p' variant='body'>
              {intl.formatMessage(
                { id: 'skills.description' },
                {
                  link: (chunks) => (
                    <Link href={localized('/docs/skills/', intl.locale)}>{chunks}</Link>
                  )
                }
              )}
            </Typography>
            <ol className='skill-list'>
              {SKILL_CATEGORIES.map((category, i) => (
                <li key={category}>
                  <span>0{i + 1}</span>
                  {intl.formatMessage({ id: category })}
                </li>
              ))}
            </ol>
          </div>
          <Installation />
        </div>
        <Star />
      </div>
    </section>
  );
}
