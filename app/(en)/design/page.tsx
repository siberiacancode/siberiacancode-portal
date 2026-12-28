import { ProductPage } from '@/app/(en)/design/ProductPage';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Design — Local Figma viewer for AI agents | SiberiaCanCode',
  description:
    'Inspect Figma layers locally with @siberiacancode/design. Explore variables, publish a static viewer and export HTML, React or Vue with CSS or Tailwind CSS.',
  path: '/design/',
  image: '/design-preview.png'
});
export default function Page() {
  return <ProductPage locale='en' />;
}
