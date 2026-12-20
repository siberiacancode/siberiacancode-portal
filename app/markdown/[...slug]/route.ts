import type { FileRouteProps } from '@/lib/doc-files';

import { filePage, fileParams } from '@/lib/doc-files';
import { pageMarkdown } from '@/lib/markdown';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => fileParams('.md');

export async function GET(_request: Request, props: FileRouteProps) {
  const page = await filePage(props, '.md');
  return new Response(await pageMarkdown(page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
  });
}
