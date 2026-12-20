'use client';

import { useEffect, useState } from 'react';

import { getReactUseStats } from '@/lib/reactuse';

import { Icon } from './Icon';

type Stats = Awaited<ReturnType<typeof getReactUseStats>>;

export function Usage({ initial }: { initial: Stats }) {
  const [stats, setStats] = useState(initial);
  const { downloads, period, stars } = stats;
  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]);
    void getReactUseStats(signal).then((latest) => {
      if (!controller.signal.aborted) setStats((prev) => ({ ...prev, ...latest }));
    });
    return () => controller.abort();
  }, []);

  return (
    <span className='usage'>
      {downloads !== undefined && (
        <span aria-label={`${downloads} weekly npm downloads`} title={`npm downloads · ${period}`}>
          <Icon name='downloads' />
          {downloads.toLocaleString('en-US')}/wk
        </span>
      )}
      {stars !== undefined && (
        <span aria-label={`${stars} GitHub stars`} title='GitHub stars'>
          <Icon name='star' />
          {stars.toLocaleString('en-US')}
        </span>
      )}
    </span>
  );
}
