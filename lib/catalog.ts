export const PACKAGES = [
  {
    id: 'reactuse',
    href: 'https://reactuse.org/docs/introduction',
    name: 'React Use',
    logo: 'reactuse',
    summaryId: 'catalog.reactuse'
  },
  {
    id: 'design',
    name: 'Design',
    landing: '/design/',
    href: '/docs/design/',
    summaryId: 'catalog.design',
    logo: 'design'
  },
  {
    id: 'mock-config',
    href: 'https://siberiacancode.github.io/mock-config/docs/introduction/what-is-mock-config-server',
    name: 'Mock Config',
    logo: 'mock',
    summaryId: 'catalog.mockConfig'
  },
  {
    id: 'apicraft',
    landing: '/apicraft/',
    href: '/docs/apicraft/',
    name: 'Apicraft',
    logo: 'apicraft',
    summaryId: 'catalog.apicraft'
  },
  {
    id: 'fetches',
    href: '/docs/fetches/',
    name: 'Fetches',
    logo: 'fetches',
    summaryId: 'catalog.fetches'
  },
  {
    id: 'frost',
    landing: '/frost/',
    href: '/docs/frost/',
    name: 'Frost',
    logo: 'frost',
    summaryId: 'catalog.frost'
  },
  {
    id: 'google-recaptcha',
    href: '/docs/google-recaptcha/',
    name: 'Google reCAPTCHA',
    logo: 'google-recaptcha',
    summaryId: 'catalog.googleRecaptcha'
  },
  {
    id: 'webcam',
    href: '/docs/webcam/',
    name: 'Webcam',
    logo: 'webcam',
    summaryId: 'catalog.webcam'
  }
] as const;

export const PRODUCTS = [
  {
    name: 'Juniors Bootcamp',
    href: 'https://juniorsbootcamp.ru',
    summaryId: 'catalog.juniors',
    logo: 'jb'
  },
  {
    name: 'Siberia Pets',
    href: 'https://siberiacancode.dev/pets/',
    summaryId: 'catalog.pets',
    logo: 'pets'
  }
] as const;

export const SKILLS = [
  {
    name: 'refinement',
    href: 'https://github.com/siberiacancode/agent-skills/tree/main/skills/workflow/refinement',
    summaryId: 'catalog.refinement'
  },
  {
    name: 'reactuse',
    href: 'https://github.com/siberiacancode/agent-skills/tree/main/skills/packages/reactuse',
    summaryId: 'catalog.reactuseSkill'
  },
  {
    name: 'web-design-guidelines',
    href: 'https://github.com/siberiacancode/agent-skills/tree/main/skills/practices/web-design-guidelines',
    summaryId: 'catalog.webDesign'
  }
] as const;

export const AGENTS = [
  ['codex', 'Codex'],
  ['cursor', 'Cursor'],
  ['github-copilot', 'GitHub Copilot'],
  ['gemini-cli', 'Gemini CLI'],
  ['claude-code', 'Claude Code']
] as const;

export const FRAMEWORKS = [
  { id: 'overview', name: 'Overview', href: '/docs/google-recaptcha/' },
  { id: 'core', name: 'Core', href: '/docs/google-recaptcha/core/' },
  { id: 'react', name: 'React', href: '/docs/google-recaptcha/react/' },
  { id: 'vue', name: 'Vue', href: '/docs/google-recaptcha/vue/' }
];
