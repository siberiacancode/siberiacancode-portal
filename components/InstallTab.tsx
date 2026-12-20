import type { ComponentProps } from 'react';

import { CodeBlockTabsTrigger } from 'fumadocs-ui/components/codeblock';

const managers = new Set(['npm', 'pnpm', 'yarn', 'bun']);

export function InstallTab({
  children,
  value,
  ...props
}: ComponentProps<typeof CodeBlockTabsTrigger>) {
  if (!managers.has(value))
    return (
      <CodeBlockTabsTrigger value={value} {...props}>
        {children}
      </CodeBlockTabsTrigger>
    );
  return (
    <CodeBlockTabsTrigger value={value} {...props} className='install-tab'>
      <span aria-hidden='true' style={{ maskImage: `url(/managers/${value}.svg)` }} />
      {children}
    </CodeBlockTabsTrigger>
  );
}
