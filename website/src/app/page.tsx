import PageView, { generateMetadata as getMetadata } from './[slug]/page';

const params = Promise.resolve({ slug: 'home' });

export const generateMetadata = () => getMetadata({ params });

export default function HomePage() {
    return <PageView params={params} />;
}
