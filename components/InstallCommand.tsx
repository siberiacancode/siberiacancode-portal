'use client';

import { useDebounceCallback } from '@siberiacancode/reactuse';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { Icon } from '@/components/Icon';

export function InstallCommand({ command }: { command: string }) {
  const intl = useIntl();
  const label = intl.formatMessage({ id: 'action.copyCommand' });
  const [status, setStatus] = useState<'copied' | 'error' | 'idle'>('idle');
  const reset = useDebounceCallback(() => setStatus('idle'), 2000);
  useEffect(() => reset.cancel, [reset]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('error');
    } finally {
      reset();
    }
  }
  return (
    <div className='relative flex h-control min-w-[min(341px,100%)] items-center gap-1.5 rounded-none border border-stroke bg-canvas pl-3 font-code text-[13px] leading-normal max-[801px]:min-w-[min(298px,100%)] max-[801px]:pl-2 max-[801px]:text-[clamp(10px,2.95vw,13px)]'>
      <code className='font-code whitespace-nowrap'>{command}</code>
      <button
        aria-label={label}
        className='ml-auto grid h-full w-11 shrink-0 place-items-center rounded-none border-l! border-stroke! hover:bg-hover!'
        title={label}
        type='button'
        onClick={copy}
      >
        <Icon
          className='size-[18px]! [stroke-linecap:round] [stroke-linejoin:round]'
          name={status === 'copied' ? 'check' : 'clone'}
        />
      </button>
      <span
        className={status === 'error' ? 'absolute top-full left-0 bg-canvas p-1' : 'sr-only'}
        role='status'
      >
        {status === 'error'
          ? intl.formatMessage({ id: 'action.manualCopy' })
          : status === 'copied'
            ? intl.formatMessage({ id: 'action.copied' })
            : ''}
      </span>
    </div>
  );
}
