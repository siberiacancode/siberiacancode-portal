import { ProductPage } from '@/app/(en)/design/ProductPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  locale: 'ru',
  title: 'Design — локальная Figma для ИИ-агентов | SiberiaCanCode',
  description:
    'Изучайте слои Figma локально с @siberiacancode/design. Просматривайте переменные, публикуйте статический сайт и экспортируйте HTML, React или Vue с CSS или Tailwind CSS.',
  path: '/design/',
  image: '/design-preview.png'
});
export default function Page() {
  return <ProductPage locale='ru' />;
}
