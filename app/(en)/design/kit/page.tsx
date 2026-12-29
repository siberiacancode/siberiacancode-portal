import { Design } from '@siberiacancode/design/react';

import { intl } from '@/lib/intl';

export const metadata = {
  title: intl.formatMessage({ id: 'design.kit' }),
  robots: { index: false }
};

export default function DesignKitPage() {
  return (
    <main id='main'>
      <Design src='/design-kit' />
    </main>
  );
}
