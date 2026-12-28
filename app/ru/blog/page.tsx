import { BlogIndex, blogMetadata } from '@/components/BlogIndex';

export const metadata = blogMetadata('ru');

export default function Page() {
  return <BlogIndex locale='ru' />;
}
