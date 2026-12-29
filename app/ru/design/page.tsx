import { ProductPage } from '@/app/(en)/design/ProductPage';
import { productMetadata } from '@/lib/metadata';

export const metadata = productMetadata('design', 'ru');

export default function Page() {
  return <ProductPage locale='ru' />;
}
