import { ProductPage } from '@/app/(en)/apicraft/ProductPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Apicraft — OpenAPI to TypeScript',
  description: 'Turn OpenAPI into TypeScript clients, hooks and test data.',
  path: '/apicraft/'
});
export default function Page() {
  return <ProductPage locale='en' />;
}
