import { eslint } from '@siberiacancode/eslint';

export default eslint(
  { design: true, typescript: true, react: true, jsx: true },
  { rules: { 'siberiacancode/function-component-definition': 'off' } },
  { ignores: ['.next/**', '.source/**', 'out/**', 'next-env.d.ts'] }
);
