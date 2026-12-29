import Link from 'next/link';
import { codeToTokens } from 'shiki';

import type { Locale } from '@/lib/locale';

import { Icon } from '@/components/Icon';
import { InstallCommand } from '@/components/InstallCommand';
import { Typography } from '@/components/Typography';
import { getIntl } from '@/lib/intl';
import { localized } from '@/lib/locale';

import { Demo } from './Demo';
import { Range } from './Range';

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
  const intl = getIntl(locale);
  const operations = await Promise.all(
    examples.map(async ({ label, schema, code, client, plugin }) => ({
      label,
      group: client ? 'clients' : 'plugins',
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
        <section className='isolate flex min-h-[clamp(390px,34vw,470px)] items-center max-[801px]:block max-[801px]:overflow-hidden max-[801px]:pt-9 max-[801px]:pb-[clamp(230px,55vw,350px)]'>
          <Range />
          <div>
            <Typography
              as='h1'
              className='mt-0! mb-4! text-[clamp(78px,8.5vw,120px)]! tracking-[-0.08em]! max-[801px]:text-[70px]!'
              variant='display'
            >
              Apicraft
            </Typography>
            <Typography
              as='p'
              className='max-w-[365px] text-xl! leading-[1.4]! tracking-[-0.03em]! text-soft! max-[1101px]:max-w-[320px] max-[1101px]:text-[17px]!'
              variant='lead'
            >
              {intl.formatMessage({ id: 'apicraft.description' })}
            </Typography>
            <div className='mt-[34px] flex items-center gap-3 max-[761px]:mt-5 max-[761px]:flex-col max-[761px]:items-start max-[761px]:gap-[7px]'>
              <Link
                className='btn primary h-control shrink-0 rounded-none whitespace-nowrap'
                href={localized('/docs/apicraft/', locale)}
              >
                {intl.formatMessage({ id: 'action.getStarted' })} <Icon name='arrow' />
              </Link>
              <InstallCommand command='npm install @siberiacancode/apicraft' />
            </div>
          </div>
        </section>
        <section className='pt-9 pb-12'>
          <Demo operations={operations} />
        </section>
      </main>
    </div>
  );
}
