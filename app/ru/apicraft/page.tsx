import { ProductPage } from '@/app/(en)/apicraft/ProductPage';
import { productMetadata } from '@/lib/metadata';

export const metadata = productMetadata('apicraft', 'ru');

export default function Page() {
  return <ProductPage locale='ru' />;
}
