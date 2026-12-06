import HomePage from '@/app/HomePage';
import { pageMetadata } from '@/app/seo';

export const generateMetadata = pageMetadata('/');
/**
 * The main page component that renders the HomePage component.
 *
 * @returns {JSX.Element} The rendered HomePage component.
 */
const Page = () => {
    return <HomePage />;
};

export default Page;
