import Link from 'next/link';

import type { Locale } from '@/lib/locale';

import { Icon } from '@/components/Icon';
import { InstallCommand } from '@/components/InstallCommand';
import { Typography } from '@/components/Typography';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';

import { Contours } from './Contours';

function Report({ locale }: { locale: Locale }) {
  const intl = getIntl(locale);
  const rows = [
    {
      label: 'frost.dependencies',
      value: 'frost.packages',
      detail: 'frost.breakdown',
      color: 'text-ink'
    },
    {
      label: 'frost.security',
      value: 'frost.high',
      detail: 'frost.scanned',
      color: 'text-frost-advisory'
    },
    {
      label: 'frost.freshness',
      value: 'frost.updates',
      detail: 'frost.versions',
      color: 'text-frost-update'
    }
  ] as const;

  return (
    <section
      aria-label={intl.formatMessage({ id: 'frost.report' })}
      className='bg-surface px-0! font-code text-[clamp(13px,1.14vw,15px)] leading-[22px] [--inset:clamp(22px,2.8vw,38px)]'
    >
      <div className='border-b border-stroke px-(--inset) pt-[19px] pb-[18px] text-[15px]'>
        <span aria-hidden='true' className='text-frost-accent'>
          ❯
        </span>{' '}
        npx frost
      </div>
      <dl className='grid gap-y-[29px] border-b border-stroke pt-[22px] pb-[25px] min-[961px]:grid-cols-3 min-[961px]:divide-x min-[961px]:divide-line min-[961px]:py-0'>
        {rows.map(({ label, value, detail, color }) => (
          <div
            key={label}
            className='grid grid-cols-[16ch_1fr] gap-y-2 px-(--inset) motion-safe:animate-terminal-line min-[961px]:grid-cols-[minmax(13ch,47%)_1fr] min-[961px]:py-[30px] nth-2:[animation-delay:310ms] nth-3:[animation-delay:620ms]'
          >
            <dt>{intl.formatMessage({ id: label })}</dt>
            <dd className={color}>{intl.formatMessage({ id: value })}</dd>
            <dd className='col-span-full text-subtle'>{intl.formatMessage({ id: detail })}</dd>
          </div>
        ))}
      </dl>
      <div className='px-(--inset) pt-[22px] pb-[37px] text-subtle max-[761px]:pb-[22px] max-[761px]:text-xs/[22px]'>
        {intl.formatMessage({ id: 'frost.path' })}
        <div className='mt-[14px] mb-[26px] flex flex-wrap gap-x-[2ch] text-ink max-[761px]:mt-2 max-[761px]:mb-[22px] max-[761px]:block max-[761px]:pl-[11ch] max-[761px]:-indent-[11ch]'>
          demo-store <span className='whitespace-nowrap'>→ demo-router@3.4.0</span>{' '}
          <span className='whitespace-nowrap text-frost-advisory max-[761px]:block max-[761px]:indent-0'>
            → demo-parser@2.1.0
          </span>
        </div>
        <span className='text-frost-fixed'>
          {intl.formatMessage({ id: 'frost.fixed' }, { version: 'demo-parser 2.1.3' })}
        </span>
        <span className='ml-[6ch] max-[761px]:hidden'>
          {intl.formatMessage({ id: 'frost.check' }, { name: 'demo-router' })}
        </span>
      </div>
    </section>
  );
}

export function ProductPage({ locale }: { locale: Locale }) {
  const intl = getIntl(locale);
  return (
    <div className='site'>
      <main className='frame' id='main'>
        <section className='isolate flex min-h-[540px] flex-col items-center overflow-hidden px-4! pt-[72px] pb-[60px] text-center max-[761px]:min-h-[474px] max-[761px]:pt-[46px] max-[761px]:pb-[54px]'>
          <Contours />
          <Icon
            className='size-11! text-frost-accent [stroke-linecap:round] max-[761px]:size-[34px]!'
            name='frost'
          />
          <Typography
            as='h1'
            className='mt-1! mb-[22px]! text-[136px]! leading-[1.03]! tracking-[-0.079em]! max-[761px]:mt-0.5! max-[761px]:mb-[17px]! max-[761px]:text-[88px]!'
            variant='display'
          >
            Frost
          </Typography>
          <Typography
            as='p'
            className='max-w-[480px] text-[21px]! leading-[30px]! tracking-[-0.55px]! text-soft! max-[761px]:max-w-[252px] max-[761px]:text-[17px]! max-[761px]:leading-[25px]!'
            variant='lead'
          >
            <span className='max-[761px]:hidden'>
              {intl.formatMessage({ id: 'frost.description' })}
            </span>
            <span className='min-[761px]:hidden'>
              {intl.formatMessage({ id: 'frost.shortDescription' })}
            </span>
          </Typography>
          <div className='mt-[46px] flex w-full items-center justify-center gap-3 max-[761px]:mt-9 max-[761px]:flex-col max-[761px]:gap-[13px]'>
            <Link
              className='btn primary h-control shrink-0 rounded-none whitespace-nowrap'
              href={localized('/docs/frost/', locale)}
            >
              {intl.formatMessage({ id: 'action.getStarted' })} <Icon name='arrow' />
            </Link>
            <InstallCommand command='npm install @siberiacancode/frost' />
          </div>
        </section>
        <Report locale={locale} />
      </main>
    </div>
  );
}
