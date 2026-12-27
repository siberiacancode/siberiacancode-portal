'use client';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import { getReactUseStats } from '@/lib/reactuse';

import { Icon } from './Icon';

type Stats = Awaited<ReturnType<typeof getReactUseStats>>;

export function Usage({ initial }: { initial: Stats }) {
  const intl = useIntl();
  const [stats, setStats] = useState(initial);
  const { downloads, period, stars } = stats;
  const githubLabel = intl.formatMessage({ id: 'usage.github' });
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
        <span
          aria-label={intl.formatMessage({ id: 'usage.downloads' }, { count: downloads })}
          title={intl.formatMessage({ id: 'usage.period' }, { period })}
        >
          <Icon name='downloads' />
          {intl.formatMessage({ id: 'usage.weekly' }, { count: downloads })}
        </span>
      )}
      <span
        aria-label={
          stars === undefined
            ? githubLabel
            : intl.formatMessage({ id: 'usage.stars' }, { count: stars })
        }
        title={githubLabel}
      >
        <Icon name='star' />
        {stars === undefined ? 'GitHub' : intl.formatNumber(stars)}
      </span>
    </span>
  );
}
