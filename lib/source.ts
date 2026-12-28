import { loader } from 'fumadocs-core/source';

import { docs, docsRu } from '@/.source/server';

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource()
});

export const russianSource = loader({ baseUrl: '/ru/docs', source: docsRu.toFumadocsSource() });
