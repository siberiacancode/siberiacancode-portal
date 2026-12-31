'use client';

import { useDebounceCallback } from '@siberiacancode/reactuse';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { Icon } from '@/components/Icon';

import { IconButton } from './Button';

interface InstallCommandProps {
  command: string;
  variant?: 'package' | 'skills';
}

export function InstallCommand({ command, variant = 'package' }: InstallCommandProps) {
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
  const icon = status === 'copied' ? 'check' : 'clone';
  const feedback = (
    <span
      className={
        status === 'error'
          ? variant === 'skills'
            ? 'block p-3'
            : 'absolute top-full left-0 bg-canvas p-1'
          : 'sr-only'
      }
      role='status'
    >
      {status === 'error'
        ? intl.formatMessage({ id: 'action.manualCopy' })
        : status === 'copied'
          ? intl.formatMessage({ id: 'action.copied' })
          : ''}
    </span>
  );

  if (variant === 'skills') {
    return (
      <>
        <button aria-label={label} className='copy' type='button' onClick={copy}>
          <code>{command}</code>
          <Icon name={icon} />
        </button>
        {feedback}
      </>
    );
  }

  return (
    <div className='relative flex h-control min-w-[min(341px,100%)] items-center gap-1.5 rounded-none border border-stroke bg-canvas pl-3 font-code text-[13px] leading-normal max-[801px]:min-w-[min(298px,100%)] max-[801px]:pl-2 max-[801px]:text-[clamp(10px,2.95vw,13px)]'>
      <code className='font-code whitespace-nowrap'>{command}</code>
      <IconButton
        aria-label={label}
        className='ml-auto h-full w-11 rounded-none border-l! border-stroke!'
        title={label}
        type='button'
        onClick={copy}
      >
        <Icon className='size-[18px]! [stroke-linecap:round] [stroke-linejoin:round]' name={icon} />
      </IconButton>
      {feedback}
    </div>
  );
}
