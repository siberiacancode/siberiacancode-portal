import { BlogIndex, blogMetadata } from '@/components/BlogIndex';

export const metadata = blogMetadata('en');
export default function Page() {
  return <BlogIndex lang='en' />;
}
