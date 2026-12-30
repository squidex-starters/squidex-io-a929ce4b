import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Banner, Cta, RichText } from '@/components/elements';
import { getComparisons, getSettings } from '@/lib/content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const comparison = (await getComparisons()).find(x => x.slug === slug);

    return { title: comparison?.title, description: comparison?.intro };
}

export default async function ComparisonPage({ params }: Props) {
    const { slug } = await params;
    const [comparisons, settings] = await Promise.all([getComparisons(), getSettings()]);
    const comparison = comparisons.find(x => x.slug === slug);

    if (!comparison) {
        notFound();
    }

    return (
        <>
            <Banner title={comparison.title} intro={comparison.intro} />
            <div className='container-page section max-w-4xl'>
                <div className='grid gap-6 sm:grid-cols-2'>
                    {comparison.offers?.map(offer => (
                        <section key={offer.name} className='rounded-box p-6 text-center shadow-lg'>
                            <h2 className='mb-3 text-2xl'>{offer.name}</h2>
                            <RichText html={offer.text} className='mx-auto' />
                        </section>
                    ))}
                </div>
                <p className='mt-4 mb-12 text-center text-sm'>{comparison.priceNote}</p>
                <RichText html={comparison.body} className='max-w-none' />
            </div>
            <Cta settings={settings} />
        </>
    );
}
