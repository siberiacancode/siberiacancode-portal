import { oxfmt } from '@siberiacancode/oxfmt';

export default {
  ...oxfmt,
  ignorePatterns: [
    '.next/**',
    '.source/**',
    'out/**',
    'design/**',
    'public/design-kit/**',
    'next-env.d.ts',
    'pnpm-lock.yaml'
  ]
};
