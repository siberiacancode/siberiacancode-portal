'use client';

import { useEffect, useRef } from 'react';

import { parallax } from '@/lib/parallax';

export function Landscape() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hero = ref.current?.closest('section');
    if (hero) return parallax(hero);
  }, []);
  return (
    <div ref={ref} aria-hidden='true' className='land'>
      <img
        alt=''
        className='mountains'
        fetchPriority='high'
        height='1350'
        src='/landscape/mountains.webp'
        width='2880'
      />
      <img alt='' className='trees' height='1220' src='/landscape/forest.webp' width='2700' />
      <img alt='' className='trees' height='1220' src='/landscape/pines.webp' width='2700' />
    </div>
  );
}
