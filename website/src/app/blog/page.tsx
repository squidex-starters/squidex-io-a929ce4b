import type { Metadata } from 'next';
import Link from 'next/link';
import { PostItem } from '@/components/cards';
import { Banner, Cta, formatDate } from '@/components/elements';
import { getLabels, getPosts, getSettings } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
    return { title: (await getLabels()).blog };
}

export default async function BlogPage() {
    const [posts, labels, settings] = await Promise.all([getPosts(), getLabels(), getSettings()]);

    const years = [...new Set(posts.map(x => x.published.slice(0, 4)))];

    return (
        <>
            <Banner title={labels.blogTitle} intro={
                    posts[0] && (
                        <>
                            {labels.lastUpdate}: <time dateTime={posts[0].published}>{formatDate(posts[0].published)}</time>
                        </>
                    )
                }
            />
            <div className='container-page section max-w-4xl'>
                {years.map(year => (
                    <section key={year} className='mb-12'>
                        <h2 className='text-5xl font-light'>{year}</h2>
                        {posts
                            .filter(x => x.published.startsWith(year))
                            .map(post => (
                                <PostItem key={post.id} post={post} />
                            ))}
                    </section>
                ))}
                <p className='text-center'>
                    <Link href={labels.olderPostsUrl} className='btn btn-outline btn-secondary text-base-content rounded-full px-8 uppercase hover:text-white'>
                        {labels.olderPosts}
                    </Link>
                </p>
            </div>
            <Cta settings={settings} />
        </>
    );
}
