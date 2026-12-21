'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { AGENTS } from '@/lib/catalog';
import { animateStar } from '@/lib/star';

import { Icon } from './Icon';

const SKILL_CATEGORIES = [
  'Human-in-the-loop workflows',
  'Libraries and frameworks',
  'Engineering best practices'
];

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
        <ul aria-label='Supported agents' className='agents'>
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
      <button aria-label='Copy command' className='copy' onClick={copy}>
        <code>{COMMAND}</code>
        <Icon name={status === 'copied' ? 'check' : 'clone'} />
      </button>
      <span className={status === 'error' ? 'block p-3' : 'sr-only'} role='status'>
        {status === 'copied'
          ? 'Copied'
          : status === 'error'
            ? 'Select and copy the command manually.'
            : ''}
      </span>
    </div>
  );
}

export function Skills() {
  return (
    <section id='skills'>
      <div className='skill-panel'>
        <div className='content'>
          <div className='text'>
            <h2>
              Agent skills.
              <span>Your AI knows your stack.</span>
            </h2>
            <p>
              <Link href='/docs/skills/'>Project instructions</Link> help your agent follow your
              team’s conventions and know when to ask for your input.
            </p>
            <ol className='skill-list'>
              {SKILL_CATEGORIES.map((category, i) => (
                <li key={category}>
                  <span>0{i + 1}</span>
                  {category}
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
