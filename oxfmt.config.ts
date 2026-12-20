import { oxfmt } from '@siberiacancode/oxfmt';

export default {
  ...oxfmt,
  ignorePatterns: ['.next/**', '.source/**', 'out/**', 'next-env.d.ts', 'pnpm-lock.yaml']
};
