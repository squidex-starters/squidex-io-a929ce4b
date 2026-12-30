import Link from 'next/link';
import sanitizeHtml from 'sanitize-html';
import type { Button as ButtonData, Settings } from '@/lib/content';
import { getImageUrl } from '@/lib/images';
import { BASE_PATH } from '@/lib/squidex';

export function Buttons({ buttons = [], className = '' }: { buttons?: ButtonData[]; className?: string }) {
    if (buttons.length === 0) {
        return null;
    }

    return (
        <div className={`flex flex-wrap gap-3 ${className}`}>
            {buttons.map((button, index) => (
                <Link key={index} href={button.url} className={`btn rounded-full px-7 uppercase ${button.style === 'secondary' ? 'btn-outline btn-secondary text-base-content hover:text-white' : 'btn-secondary'}`}>
                    {button.label}
                </Link>
            ))}
        </div>
    );
}

export function Photo({ id, alt = '', className = '', eager }: { id?: string; alt?: string; className?: string; eager?: boolean }) {
    if (!id) {
        return null;
    }

    return (
        <img
            src={getImageUrl(id, 800)}
            srcSet={[400, 800, 1600].map(x => `${getImageUrl(id, x)} ${x}w`).join(', ')}
            sizes='(min-width: 1024px) 600px, 100vw'
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            className={className}
        />
    );
}

export function RichText({ html, className = '' }: { html: string; className?: string }) {
    const safeHtml = sanitizeHtml(html, {
        allowedAttributes: { a: ['href'], th: ['colspan', 'scope'] },
        transformTags: {
            a: (tagName, { href }) => ({
                tagName,
                attribs: { href: /^\/(?!\/)/.test(href) ? BASE_PATH + href : href },
            }),
        },
    });

    // Wide tables and code blocks scroll on small screens and can be focused with the keyboard.
    const scrollable = safeHtml
        .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
        .replaceAll('</table>', '</table></div>')
        .replaceAll('<pre>', '<pre tabindex="0">');

    return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: scrollable }} />;
}

export function Banner({ title, intro, children }: { title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
    return (
        <div className='bg-primary text-primary-content'>
            <div className='container-page py-12'>
                {children}
                <h1 className='text-3xl sm:text-4xl'>{title}</h1>
                {intro && <p className='mt-4 text-lg sm:text-xl'>{intro}</p>}
            </div>
        </div>
    );
}

export function Cta({ settings }: { settings: Settings }) {
    return (
        <section className='bg-base-200'>
            <div className='container-page section flex flex-col items-center text-center'>
                <h2 className='title-large'>{settings.ctaTitle}</h2>
                <p className='mt-3 mb-7 text-lg'>{settings.ctaText}</p>
                <Buttons buttons={[{ label: settings.ctaLabel, url: settings.ctaUrl }]} />
            </div>
        </section>
    );
}

export function Check({ className = 'text-accent' }: { className?: string }) {
    return (
        <svg viewBox='0 0 24 24' className={`mt-1 size-4 shrink-0 fill-none stroke-current stroke-3 ${className}`} aria-hidden='true'>
            <path d='m4 12 5 5L20 6' />
        </svg>
    );
}

export function formatDate(value: string) {
    return new Date(value).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' });
}
