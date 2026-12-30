import '@fontsource-variable/lexend';
import '@fontsource-variable/roboto';
import './globals.css';

import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import type { Link as LinkData } from '@/lib/content';
import { getSettings } from '@/lib/content';
import { getImageUrl } from '@/lib/images';
import { SITE_URL } from '@/lib/squidex';

export async function generateMetadata(): Promise<Metadata> {
    const { name } = await getSettings();

    return {
        metadataBase: new URL(SITE_URL),
        title: { default: name, template: `%s - ${name} CMS` },
        robots: { index: !process.env.IS_PREVIEW },
    };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const settings = await getSettings();

    const groups = Object.entries(Object.groupBy(settings.footer ?? [], x => x.group || '')) as [string, LinkData[]][];

    return (
        <html lang='en' data-theme='site'>
            <body className='flex min-h-screen flex-col'>
                <a href='#content' className='btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50'>
                    Skip to content
                </a>
                <Header settings={settings} logoUrl={settings.logo?.[0] ? getImageUrl(settings.logo[0], 100) : undefined} />
                <main id='content' className='grow'>
                    {children}
                </main>
                <footer className='border-base-300 border-t'>
                    <div className='container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4'>
                        {groups.map(([group, links]) => (
                            <nav key={group} aria-label={group || 'Footer'}>
                                {group && <h2 className='mb-4 text-base font-semibold uppercase'>{group}</h2>}
                                <ul className='grid gap-2.5'>
                                    {links.map(link => (
                                        <li key={link.url}>
                                            <Link href={link.url} className='link link-hover'>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>
                </footer>
            </body>
        </html>
    );
}
