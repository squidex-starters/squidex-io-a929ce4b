import Link from 'next/link';
import type { Post, Testimonial } from '@/lib/content';
import { formatDate, Photo } from './elements';

export function PostItem({ post, heading: Heading = 'h3' }: { post: Post; heading?: 'h3' }) {
    return (
        <article className='border-base-300 relative flex flex-col gap-2 border-b py-6'>
            <time dateTime={post.published} className='order-first text-sm'>
                {formatDate(post.published)}
            </time>
            <Heading className='text-xl'>
                <Link href={post.externalUrl || `/post/${post.slug}`} className='hover:text-link after:absolute after:inset-0'>
                    {post.title}
                </Link>
            </Heading>
            <p>{post.summary}</p>
        </article>
    );
}

export function Quote({ testimonial }: { testimonial: Testimonial }) {
    const logo = <Photo id={testimonial.logo?.[0]} alt={testimonial.company} className='h-10 w-auto max-w-48 object-contain' />;

    return (
        <figure className='bg-base-100 rounded-box flex h-full flex-col gap-5 p-7 shadow-lg'>
            {testimonial.url ? (
                <Link href={testimonial.url} className='self-start'>
                    {logo}
                </Link>
            ) : (
                logo
            )}
            <blockquote className='grow whitespace-pre-line'>{testimonial.text}</blockquote>
            <figcaption className='flex items-center gap-4'>
                <Photo id={testimonial.photo?.[0]} className='size-14 rounded-full object-cover' />
                <span>
                    <span className='text-heading block font-semibold'>{testimonial.name}</span>
                    <span className='text-sm'>{testimonial.company}</span>
                </span>
            </figcaption>
        </figure>
    );
}
