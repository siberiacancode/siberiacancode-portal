import { ProductPage } from '@/app/(en)/frost/ProductPage';
import { productMetadata } from '@/lib/metadata';

export const metadata = productMetadata('frost', 'ru');

export default function Page() {
  return <ProductPage locale='ru' />;
}
