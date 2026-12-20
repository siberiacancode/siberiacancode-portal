import { Card } from 'fumadocs-ui/components/card';

import { PACKAGES } from '@/lib/catalog';

export function ReactUseBanner() {
  const reactuse = PACKAGES.find((item) => item.id === 'reactuse')!;
  return (
    <Card
      external
      description={reactuse.summary.en}
      href={reactuse.href}
      title='Explore React Use'
    />
  );
}
