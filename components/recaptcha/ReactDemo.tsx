'use client';

import { GoogleReCaptchaCheckbox, GoogleReCaptchaProvider } from '@google-recaptcha/react';
import { useTheme } from 'next-themes';
import { useState } from 'react';

interface DemoProps {
  type: 'v2-checkbox' | 'v2-invisible' | 'v3';
}

// The same public test key as the standalone reCAPTCHA documentation.
const TEST_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

export function ReactDemo({ type }: DemoProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const theme = useTheme().resolvedTheme === 'light' ? 'light' : 'dark';
  const options =
    type === 'v2-checkbox'
      ? { type }
      : { type, explicit: { container: 'recaptcha-container', badge: 'inline' as const } };
  return (
    <div className='recaptcha-demo not-prose'>
      {!loaded ? (
        <button onClick={() => setLoaded(true)}>Load Google reCAPTCHA demo</button>
      ) : failed ? (
        <p role='status'>
          Google reCAPTCHA could not load. Check your connection and reload the page.
        </p>
      ) : (
        <GoogleReCaptchaProvider
          key={theme}
          {...options}
          siteKey={TEST_SITE_KEY}
          theme={theme}
          onError={async () => setFailed(true)}
        >
          {type === 'v2-checkbox' ? (
            <GoogleReCaptchaCheckbox theme={theme} />
          ) : (
            <div id='recaptcha-container' />
          )}
        </GoogleReCaptchaProvider>
      )}
    </div>
  );
}
