import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Banner, Cta, formatDate, Photo, RichText } from '@/components/elements';
import { getLabels, getPosts, getSettings, type Post } from '@/lib/content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = (await getPosts()).find(x => x.slug === slug);

    return { title: post?.title, description: post?.summary };
}

export default async function PostPage({ params }: Props) {
    const { slug } = await params;
    const [posts, labels, settings] = await Promise.all([getPosts(), getLabels(), getSettings()]);

    const index = posts.findIndex(x => x.slug === slug);
    const post = posts[index];

    if (!post?.parts?.length) {
        notFound();
    }

    const neighbour = (label: string, other?: Post) =>
        other && (
            <Link href={other.externalUrl || `/post/${other.slug}`} className='rounded-box hover:text-link block p-5 shadow-md'>
                <span className='block text-sm'>{label}</span> <span className='text-heading font-semibold'>{other.title}</span>
            </Link>
        );

    return (
        <>
            <Banner title={post.title}>
                <nav aria-label='Breadcrumb' className='mb-4 flex gap-2 text-sm'>
                    <Link href='/' className='link'>
                        {labels.home}
                    </Link>
                    <span aria-hidden='true'>/</span>
                    <Link href='/blog' className='link'>
                        {labels.blog}
                    </Link>
                </nav>
            </Banner>
            <article className='container-page section max-w-4xl'>
                <p className='mb-6 text-sm'>
                    <time dateTime={post.published}>{formatDate(post.published)}</time>
                    {post.readTime && ` · ${post.readTime}`}
                </p>
                <p className='border-base-300 text-heading mb-8 border-b pb-8 text-xl'>{post.summary}</p>
                {post.parts.map((part, i) => (
                    <div key={i} className='mb-6'>
                        {part.text && <RichText html={part.text} className='max-w-none' />}
                        <Photo id={part.image?.[0]} alt={part.imageAlt} className='rounded-box border-base-300 mt-6 w-full border' />
                    </div>
                ))}
                <div className='mt-12 grid gap-4 sm:grid-cols-2'>
                    {neighbour(labels.previousPost, posts[index + 1])}
                    {neighbour(labels.nextPost, posts[index - 1])}
                </div>
                <p className='mt-8'>
                    <Link href='/blog' className='link text-link'>
                        {labels.backToAll}
                    </Link>
                </p>
            </article>
            <Cta settings={settings} />
        </>
    );
}
