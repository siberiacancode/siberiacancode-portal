import { ProductPage } from '@/app/(en)/apicraft/ProductPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'ru',
  title: 'Apicraft — из OpenAPI в TypeScript',
  description: 'Создавайте клиенты TypeScript, хуки и тестовые данные по схеме OpenAPI.',
  path: '/apicraft/',
  image: '/apicraft-preview.png'
});
export default function Page() {
  return <ProductPage locale='ru' />;
}
