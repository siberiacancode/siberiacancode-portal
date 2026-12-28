import { rehypeCodeDefaultOptions, remarkNpm } from 'fumadocs-core/mdx-plugins';
import { pageSchema } from 'fumadocs-core/source/schema';
import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { transformerTwoslash } from 'fumadocs-twoslash';
import z from 'zod';

const documentation = (dir: string) =>
  defineDocs({
    dir,
    docs: {
      postprocess: {
        includeProcessedMarkdown: {
          headingIds: false,
          filterElement(node) {
            return node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement'
              ? 'children-only'
              : true;
          }
        }
      }
    }
  });

export const docs = documentation('content/docs');
export const docsRu = documentation('content/ru/docs');
export const blog = defineDocs({
  dir: 'content/blog',
  docs: {
    schema: pageSchema.extend({
      date: z.string(),
      description: z.string(),
      logo: z.string().default('reactuse')
    })
  }
});

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [[remarkNpm, { persist: { id: 'package-manager' } }]],
    rehypeCodeOptions: {
      themes: { light: 'github-light', dark: 'github-dark' },
      transformers: [...(rehypeCodeDefaultOptions.transformers ?? []), transformerTwoslash()]
    }
  }
});
