'use client';

import type { ReactNode } from 'react';

import Link from 'next/link';
import { useState } from 'react';

import { Icon } from '@/components/Icon';

import styles from './page.module.css';

interface Operation {
  config: string;
  group: string;
  href: string;
  label: string;
  schema: ReactNode;
  snippet: ReactNode;
}

export function Demo({ operations }: { operations: Operation[] }) {
  const [active, setActive] = useState(operations[0]);
  return (
    <>
      <div className={styles.bar}>
        <h2>
          OpenAPI <span>→</span> TypeScript
        </h2>
        <div className={styles.routes} data-design-layer='Integrations'>
          {['Clients', 'Plugins'].map((group) => (
            <div key={group} aria-label={group} role='group'>
              {operations
                .filter((item) => item.group === group)
                .map((item) => (
                  <button
                    key={item.label}
                    aria-pressed={item === active}
                    onClick={() => setActive(item)}
                  >
                    {item.label}
                  </button>
                ))}
            </div>
          ))}
        </div>
      </div>
      <div aria-live='polite' className={styles.demo}>
        <pre data-design-layer='OpenAPI'>{active.schema}</pre>
        <pre data-design-layer='TypeScript'>{active.snippet}</pre>
        <div className={styles.config} data-design-layer='Configuration'>
          <div className={styles.setting}>
            <Icon name='apicraft' />
            <code>{active.config}</code>
          </div>
          <Link className='more' href={active.href}>
            {active.label} docs <Icon name='arrow' />
          </Link>
        </div>
      </div>
    </>
  );
}

const command = 'npm install @siberiacancode/apicraft';

export function Install() {
  const [status, setStatus] = useState('Copy install command');
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed. Select the command to copy it manually.');
    }
  }
  return (
    <div className={styles.install}>
      <code>{command}</code>
      <button aria-label='Copy install command' onClick={copy}>
        <Icon name={status === 'Copied' ? 'check' : 'clone'} />
      </button>
      <span className={status.startsWith('Copy failed') ? styles.error : 'sr-only'} role='status'>
        {status}
      </span>
    </div>
  );
}
