'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { Settings } from '@/lib/content';

export function Header({ settings, logoUrl }: { settings: Settings; logoUrl?: string }) {
    const pathname = usePathname();
    const mobile = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        if (mobile.current) {
            mobile.current.open = false;
        }
    }, [pathname]);

    const items = settings.menu?.map(link => (
        <li key={link.url}>
            <Link href={link.url} aria-current={pathname === link.url ? 'page' : undefined} className='font-medium'>
                {link.label}
            </Link>
        </li>
    ));

    const buttons = settings.buttons?.map(button => (
        <Link
            key={button.label}
            href={button.url}
            className={`btn btn-sm rounded-full px-5 uppercase ${button.style === 'secondary' ? 'btn-outline btn-secondary text-base-content hover:text-white' : 'btn-secondary'}`}
        >
            {button.label}
        </Link>
    ));

    return (
        <header className='bg-base-100 border-base-300 sticky top-0 z-30 border-b'>
            <div className='container-page flex items-center justify-between gap-4 py-3'>
                <Link href='/' className='text-heading font-display flex items-center gap-1.5 text-3xl font-bold tracking-tighter lowercase'>
                    {logoUrl && <img src={logoUrl} alt='' className='h-9 w-auto' />}
                    <span>
                        {settings.logoText}
                        <span className='text-link font-normal'>{settings.logoTextEnd}</span>
                    </span>
                </Link>
                <nav aria-label='Main' className='ml-auto hidden lg:block'>
                    <ul className='menu menu-horizontal'>{items}</ul>
                </nav>
                <div className='hidden gap-2 lg:flex'>{buttons}</div>
                <details className='dropdown dropdown-end lg:hidden' ref={mobile}>
                    <summary className='btn btn-ghost btn-square' aria-label='Menu'>
                        <svg viewBox='0 0 24 24' className='size-6 stroke-current stroke-2' aria-hidden='true'>
                            <path d='M4 7h16M4 12h16M4 17h16' />
                        </svg>
                    </summary>
                    <nav aria-label='Mobile' className='dropdown-content bg-base-100 rounded-box w-64 p-2 shadow-lg'>
                        <ul className='menu w-full text-base'>{items}</ul>
                        <div className='flex flex-wrap gap-2 p-2'>{buttons}</div>
                    </nav>
                </details>
            </div>
        </header>
    );
}
