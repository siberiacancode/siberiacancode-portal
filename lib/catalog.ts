export const PACKAGES = [
  {
    id: 'reactuse',
    href: 'https://reactuse.org/docs/introduction',
    name: 'React Use',
    logo: 'reactuse',
    summary: {
      ru: 'React-хуки для работы с состоянием, событиями и браузерными API.',
      en: 'React hooks for state, events and browser APIs.'
    }
  },
  {
    id: 'mock-config',
    href: 'https://siberiacancode.github.io/mock-config/docs/introduction/what-is-mock-config-server',
    name: 'Mock Config Server',
    logo: 'mock',
    summary: {
      ru: 'Мок-сервер для REST, GraphQL и WebSocket из одного конфига.',
      en: 'Mock REST, GraphQL and WebSocket APIs with one config.'
    }
  },
  {
    id: 'fetches',
    href: '/docs/fetches/',
    name: 'Fetches',
    logo: 'fetches',
    summary: {
      ru: 'Лёгкий HTTP-клиент для типизированных запросов к API.',
      en: 'A lightweight HTTP client for typed API requests.'
    }
  },
  {
    id: 'apicraft',
    href: '/docs/apicraft/',
    name: 'Apicraft',
    logo: 'apicraft',
    summary: {
      ru: 'Генерация типов, запросов и хуков из схемы OpenAPI.',
      en: 'Generate types, requests and hooks from an OpenAPI schema.'
    }
  },
  {
    id: 'google-recaptcha',
    href: '/docs/google-recaptcha/',
    name: 'Google reCAPTCHA',
    logo: 'google-recaptcha',
    summary: {
      ru: 'Защита форм от спама с помощью Google reCAPTCHA в React и Vue.',
      en: 'Protect React and Vue forms from spam with Google reCAPTCHA.'
    }
  },
  {
    id: 'webcam',
    href: '/docs/webcam/',
    name: 'Webcam',
    logo: 'webcam',
    summary: {
      ru: 'Компоненты и хуки для доступа к камере и съёмки фото в React.',
      en: 'React components and hooks for webcam previews and snapshots.'
    }
  }
] as const;

export const PRODUCTS = [
  {
    name: 'Juniors Bootcamp',
    href: 'https://juniorsbootcamp.ru',
    summary: {
      ru: 'Бесплатная площадка для практики фронтенда на задачах из реальных проектов.',
      en: 'Practice frontend development for free with tasks from real projects.'
    },
    logo: 'jb'
  },
  {
    name: 'Siberia Pets',
    href: 'https://github.com/siberiacancode/siberia-pets',
    summary: {
      ru: 'Пиксельные питомцы для боковой панели редактора и трансляций в OBS.',
      en: 'Pixel pets that live in your editor sidebar or join your OBS stream.'
    },
    logo: 'pets'
  }
] as const;

export const SKILLS = [
  {
    name: 'refinement',
    href: 'https://github.com/siberiacancode/agent-skills/tree/main/skills/workflow/refinement',
    summary: {
      ru: 'Уточнить задачу и критерии приёмки',
      en: 'Clarify requirements and acceptance criteria'
    }
  },
  {
    name: 'reactuse',
    href: 'https://github.com/siberiacancode/agent-skills/tree/main/skills/packages/reactuse',
    summary: {
      ru: 'Подобрать React-хуки для проекта',
      en: 'Find React hooks for your project'
    }
  },
  {
    name: 'web-design-guidelines',
    href: 'https://github.com/siberiacancode/agent-skills/tree/main/skills/practices/web-design-guidelines',
    summary: {
      ru: 'Проверить удобство и доступность интерфейса',
      en: 'Review usability and accessibility'
    }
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
