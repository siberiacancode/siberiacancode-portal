import { Design } from '@siberiacancode/design/react';

export const metadata = {
  title: 'SiberiaCanCode · UI kit',
  robots: { index: false }
};

export default function DesignKitPage() {
  return (
    <main id='main'>
      <Design src='/design-kit' />
    </main>
  );
}
