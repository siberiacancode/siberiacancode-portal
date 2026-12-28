import Link from 'next/link';
import { codeToTokens } from 'shiki';

import type { Locale } from '@/lib/locale';

import { Icon } from '@/components/Icon';
import { Typography } from '@/components/Typography';
import { localized } from '@/lib/locale';

import { Demo, Install } from './Demo';
import { Range } from './Range';

import styles from './page.module.css';

const description = 'Turn OpenAPI into TypeScript clients, hooks and test data.';

const endpoint = `/users/{username}:
  get:
    operationId: getUserByName
    parameters:
      - name: username
        in: path
        required: true
        schema: { type: string }`;

const model = `components:
  schemas:
    User:
      type: object
      required: [name]
      properties:
        name: { type: string }`;

const examples = [
  {
    label: 'fetches',
    client: 'fetches',
    schema: endpoint,
    code: `const response = await getUserByName({
  path: { username: 'alice' },
  config: { context: { source: 'profile' } }
});

console.log(response.options.context?.source);
console.log(response.data);`
  },
  {
    label: 'Axios',
    client: 'axios',
    schema: endpoint,
    code: `const response = await getUserByName({
  path: { username: 'alice' },
  config: { timeout: 5000 }
});

console.log(response.status); // 200
console.log(response.data);   // { name: 'Alice' }`
  },
  {
    label: 'ofetch',
    client: 'ofetch',
    schema: endpoint,
    code: `const user = await getUserByName({
  path: { username: 'alice' },
  config: { retry: 0 }
});

console.log(user); // { name: 'Alice' }`
  },
  {
    label: 'TanStack Query',
    plugin: 'tanstack',
    schema: endpoint,
    code: `function UserName() {
  const { data } = useGetUserByNameQuery({
    request: { path: { username: 'alice' } },
    params: { staleTime: 60_000 }
  });

  return data?.status === 200 ? data.data.name : null;
}`
  },
  {
    label: 'Zod',
    plugin: 'zod',
    schema: model,
    code: `import { zUser } from './generated/api/zod.gen';

const user = zUser.parse({ name: 'Alice' });
const result = zUser.safeParse({ name: 42 });

console.log(result.success); // false`
  },
  {
    label: 'Valibot',
    plugin: 'valibot',
    schema: model,
    code: `import * as v from 'valibot';
import { vUser } from './generated/api/valibot.gen';

const user = v.parse(vUser, { name: 'Alice' });
const result = v.safeParse(vUser, { name: 42 });

console.log(result.success); // false`
  },
  {
    label: 'Faker',
    plugin: 'faker',
    schema: model,
    code: `import { createUserFake } from './generated/api';

const user = createUserFake({ name: 'Alice' });
const team = Array.from(
  { length: 3 },
  () => createUserFake()
);`
  }
];

async function highlight(code: string, lang: 'ts' | 'yaml') {
  const { tokens } = await codeToTokens(code, {
    lang,
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false
  });
  return (
    <code>
      {tokens.map((line) =>
        line.length === 0 ? (
          '\n'
        ) : (
          <span key={line[0]?.offset}>
            {line.map((token) => (
              <span key={token.offset} style={token.htmlStyle}>
                {token.content}
              </span>
            ))}
            {'\n'}
          </span>
        )
      )}
    </code>
  );
}
export async function ProductPage({ locale }: { locale: Locale }) {
  const operations = await Promise.all(
    examples.map(async ({ label, schema, code, client, plugin }) => ({
      label,
      group: client ? 'Clients' : 'Plugins',
      href: client ? `/docs/apicraft/clients/${client}/` : `/docs/apicraft/plugins/${plugin}/`,
      config: client
        ? `instance: '${client}'`
        : `${plugin === 'tanstack' ? "instance: 'axios', " : ''}plugins: ['${plugin}']`,
      schema: await highlight(schema, 'yaml'),
      snippet: await highlight(code, 'ts')
    }))
  );
  return (
    <div className='site'>
      <main className='frame' id='main'>
        <section className={styles.banner}>
          <Range />
          <div>
            <Typography as='h1' variant='display'>
              Apicraft
            </Typography>
            <Typography as='p' variant='lead'>
              {locale === 'ru'
                ? 'Создавайте клиенты TypeScript, хуки и тестовые данные по схеме OpenAPI.'
                : description}
            </Typography>
            <div className='actions'>
              <Link className='btn primary' href={localized('/docs/apicraft/', locale)}>
                {locale === 'ru' ? 'Начать' : 'Get started'} <Icon name='arrow' />
              </Link>
              <Install />
            </div>
          </div>
        </section>
        <section className={styles.example}>
          <Demo operations={operations} />
        </section>
      </main>
    </div>
  );
}
