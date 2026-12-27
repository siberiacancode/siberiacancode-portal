import { oxfmt } from '@siberiacancode/oxfmt';

export default {
  ...oxfmt,
  ignorePatterns: [
    '.next/**',
    '.source/**',
    'out/**',
    'public/design-kit/**',
    'next-env.d.ts',
    'pnpm-lock.yaml'
  ]
};
