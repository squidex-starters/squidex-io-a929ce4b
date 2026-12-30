import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Banner, Cta } from '@/components/elements';
import { Sections } from '@/components/Sections';
import { getPages, getSettings } from '@/lib/content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = await getPage(params);

    return { title: page?.slug === 'home' ? { absolute: page.title } : page?.title, description: page?.description };
}

export default async function PageView({ params }: Props) {
    const [page, settings] = await Promise.all([getPage(params), getSettings()]);

    if (!page) {
        notFound();
    }

    return (
        <>
            {page.intro && <Banner title={page.title} intro={page.intro} />}
            <Sections sections={page.sections} />
            {page.showCta && <Cta settings={settings} />}
        </>
    );
}

async function getPage(params: Props['params']) {
    const { slug } = await params;

    return (await getPages()).find(x => x.slug === slug);
}
