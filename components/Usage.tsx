'use client';

import { useEffect, useState } from 'react';

import type { LocalizedProps } from '@/lib/i18n';

import { translate } from '@/lib/i18n';

import { Icon } from './Icon';

// Keep the last known figures when npm or GitHub is unreachable.
const SNAPSHOT = { stars: 574, downloads: 140299, start: '2026-11-15', end: '2026-12-14' };

export function Usage({ lang }: LocalizedProps) {
  const t = translate(lang);
  const [usage, setUsage] = useState(SNAPSHOT);
  useEffect(() => {
    const controller = new AbortController();
    const day = (offset: number) =>
      new Date(Date.now() - offset * 86400000).toISOString().slice(0, 10);
    const start = day(30);
    const end = day(1);
    const options = { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]) };
    async function load(url: string) {
      const response = await fetch(url, options);
      if (response.ok) return response.json();
    }
    load('https://api.github.com/repos/siberiacancode/reactuse')
      .then((data) => {
        if (Number.isInteger(data?.stargazers_count))
          setUsage((prev) => ({ ...prev, stars: data.stargazers_count }));
      })
      .catch(() => {
        /* Use the snapshot. */
      });
    load(`https://api.npmjs.org/downloads/point/${start}:${end}/@siberiacancode/reactuse`)
      .then((data) => {
        if (Number.isInteger(data?.downloads) && data.start === start && data.end === end)
          setUsage((prev) => ({ ...prev, downloads: data.downloads, start, end }));
      })
      .catch(() => {
        /* Use the snapshot. */
      });
    return () => controller.abort();
  }, []);
  const dates = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' });
  const period = dates.formatRange(new Date(usage.start), new Date(usage.end));
  const label = `${t('Скачивания npm', 'npm downloads')} · ${
    period
  } · ${usage.downloads.toLocaleString(lang)}`;
  const stars = `${t('Звёзды GitHub', 'GitHub stars')} · ${usage.stars}`;
  return (
    <span className='usage'>
      <span aria-label={label} title={label}>
        <Icon name='downloads' />
        {Math.round(usage.downloads / 1000)}
        {t(' тыс.', 'k')}
      </span>
      <span aria-label={stars} title={stars}>
        <Icon name='star' />
        {usage.stars.toLocaleString(lang)}
      </span>
    </span>
  );
}
