import { docRoute } from '@/components/DocPage';

export const dynamicParams = false;
const route = docRoute('ru');
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
