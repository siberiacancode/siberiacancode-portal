'use client';

import type { ReactNode } from 'react';

import Link from 'next/link';
import { useState } from 'react';
import { useIntl } from 'react-intl';

import { Icon } from '@/components/Icon';
import { Typography } from '@/components/Typography';
import { localized } from '@/lib/locale';

const codeBlock =
  'grid min-h-[220px] items-center bg-surface px-6 py-5 font-code text-sm leading-[1.6] wrap-anywhere whitespace-pre-wrap max-[801px]:min-h-[184px] max-[801px]:p-3.5 max-[801px]:text-xs [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)';

interface Operation {
  config: string;
  group: string;
  href: string;
  label: string;
  schema: ReactNode;
  snippet: ReactNode;
}

export function Demo({ operations }: { operations: Operation[] }) {
  const intl = useIntl();
  const [active, setActive] = useState(operations[0]);
  return (
    <>
      <div className='mb-[22px] flex flex-wrap items-center justify-between gap-5'>
        <Typography as='h2' className='text-[clamp(26px,2.4vw,36px)]!' variant='section'>
          OpenAPI <span className='text-[#bc411e] dark:text-[#ff8055]'>→</span> TypeScript
        </Typography>
        <div className='flex flex-wrap items-center justify-between gap-1 max-[801px]:w-full max-[801px]:flex-col max-[801px]:items-start'>
          {(['clients', 'plugins'] as const).map((group) => (
            <div
              key={group}
              aria-label={intl.formatMessage({ id: `docs.${group}` })}
              className='flex flex-wrap items-center min-[801px]:not-first:border-l min-[801px]:not-first:border-stroke min-[801px]:not-first:pl-1.5'
              role='group'
            >
              {operations
                .filter((item) => item.group === group)
                .map((item) => (
                  <button
                    key={item.label}
                    aria-pressed={item === active}
                    className='px-2.5! py-[9px]! text-sm! leading-normal! text-subtle! hover:text-ink! aria-pressed:bg-hover! aria-pressed:text-ink! max-[801px]:px-1.5! max-[801px]:py-2! max-[801px]:text-[clamp(11px,3.3vw,14px)]!'
                    onClick={() => setActive(item)}
                  >
                    {item.label}
                  </button>
                ))}
            </div>
          ))}
        </div>
      </div>
      <div
        aria-live='polite'
        className='grid grid-cols-2 gap-px border border-stroke bg-stroke max-[801px]:grid-cols-1'
      >
        <pre className={codeBlock}>{active.schema}</pre>
        <pre className={codeBlock}>{active.snippet}</pre>
        <div className='col-span-full flex flex-wrap items-center justify-between gap-3 bg-canvas px-6 py-3.5 font-code text-[13px] text-soft max-[801px]:px-3.5 max-[801px]:text-xs'>
          <div className='flex items-center gap-2.5'>
            <Icon className='h-4! w-[18px]! text-ink' name='apicraft' />
            <code>{active.config}</code>
          </div>
          <Link
            className='more font-sans hover:text-ink!'
            href={localized(active.href, intl.locale)}
          >
            {intl.formatMessage({ id: 'apicraft.docs' }, { name: active.label })}{' '}
            <Icon name='arrow' />
          </Link>
        </div>
      </div>
    </>
  );
}
