import { eslint } from '@siberiacancode/eslint';

export default eslint(
  { design: true, typescript: true, react: true, jsx: true },
  { rules: { 'siberiacancode/function-component-definition': 'off' } },
  {
    files: ['design/document.json'],
    rules: {
      'siberiacancode-design/base-structure': [
        'error',
        {
          required: true,
          catalogs: {
            'Primitive tokens': [
              'Spacing',
              'Radius',
              'Size',
              'Border width',
              'Font family',
              'Viewport',
              'Color'
            ],
            'Semantic tokens': ['Dimensions', 'Color'],
            'Type styles': ['Typography'],
            Typography: ['Variants', 'Responsive'],
            Icons: ['Branding', 'Color', 'Lucide'],
            Arts: ['Package artwork'],
            Examples: ['Text and code', 'Theme and layout']
          }
        }
      ],
      'siberiacancode-design/typography-presentation': [
        'error',
        { fontFamily: 'Inter', themes: ['Light', 'Dark'] }
      ],
      'siberiacancode-design/ui-kit-presentation': ['error', { themes: ['Light', 'Dark'] }]
    }
  },
  { ignores: ['.next/**', '.source/**', 'out/**', 'next-env.d.ts'] }
);
