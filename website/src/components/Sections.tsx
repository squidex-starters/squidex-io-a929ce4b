import Link from 'next/link';
import type { Card, Section } from '@/lib/content';
import { getFaqs, getPlans, getPosts, getTestimonials } from '@/lib/content';
import { PostItem, Quote } from './cards';
import { Buttons, Check, Photo, RichText } from './elements';
import { Plans } from './Plans';

type Group = Extract<Section, { schemaName: 'feature-group' }>;

export function Sections({ sections = [] }: { sections?: Section[] }) {
    const groups = sections.filter((x): x is Group => x.schemaName === 'feature-group');
    const others = sections.filter(x => x.schemaName !== 'feature-group');

    if (groups.length === 0) {
        return others.map((section, index) => <SectionView key={index} section={section} />);
    }

    return (
        <>
            <div className='container-page section grid gap-12 lg:grid-cols-[13rem_1fr]'>
                <nav aria-label='On this page'>
                    <ul className='flex flex-wrap gap-x-5 lg:sticky lg:top-24 lg:block'>
                        {groups.map(group => (
                            <li key={group.anchor} className='lg:border-base-300 lg:border-b'>
                                <a href={`#${group.anchor}`} className='hover:text-link block py-2.5'>
                                    {group.menuLabel}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className='grid min-w-0 gap-20'>
                    {groups.map(group => (
                        <FeatureGroup key={group.anchor} group={group} />
                    ))}
                </div>
            </div>
            {others.map((section, index) => (
                <SectionView key={index} section={section} />
            ))}
        </>
    );
}

function FeatureGroup({ group }: { group: Group }) {
    return (
        <section id={group.anchor} className='scroll-mt-24'>
            <h2 className='text-3xl'>{group.title}</h2>
            {group.intro && <RichText html={group.intro} className='mt-3' />}
            <div className='mt-8 grid gap-12'>
                {group.items?.map((item, index) => (
                    <article key={item.title} className={`grid items-center gap-6 ${item.image ? 'md:grid-cols-2 md:gap-10' : ''}`}>
                        {item.image && (
                            <div className={`flex justify-center ${index % 2 ? 'md:order-2' : ''}`}>
                                <Photo id={item.image[0]} alt={item.title} className='max-h-80 w-auto max-w-full object-contain' />
                            </div>
                        )}
                        <div>
                            {item.badge && <p className='badge badge-primary mb-2'>{item.badge}</p>}
                            <h3 className='mb-2 text-xl'>{item.title}</h3>
                            <RichText html={item.text} />
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

async function SectionView({ section }: { section: Section }) {
    switch (section.schemaName) {
        case 'hero':
            return (
                <section className='to-base-200 bg-linear-to-b from-white from-60% to-60%'>
                    <div className='container-page flex flex-col items-center pt-10 pb-16 text-center'>
                        {section.eyebrow && (
                            <p className='bg-base-200 mb-6 flex items-center gap-3 rounded-full px-3 py-1 text-sm font-semibold'>
                                {section.badge && <span className='badge badge-primary badge-sm'>{section.badge}</span>}
                                {section.eyebrow}
                            </p>
                        )}
                        <h1 className='max-w-xl text-4xl leading-tight sm:text-5xl'>
                            {section.title} <strong className='text-link font-semibold'>{section.highlight}</strong> {section.titleEnd}{' '}
                            <strong className='text-link font-semibold'>{section.highlightEnd}</strong>
                        </h1>
                        {section.text && <p className='text-heading mt-6 text-lg leading-loose whitespace-pre-line'>{section.text}</p>}
                        <Buttons buttons={section.buttons} className='mt-8 justify-center' />
                        <ul className='mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 font-semibold'>
                            {section.points?.map(point => (
                                <li key={point} className='flex gap-2'>
                                    <Check />
                                    {point}
                                </li>
                            ))}
                        </ul>
                        <Photo
                            id={section.image?.[0]}
                            alt={section.imageAlt}
                            eager
                            className='border-base-300 rounded-box mt-12 w-full max-w-4xl border-8 shadow-xl'
                        />
                    </div>
                </section>
            );
        case 'card-grid':
            return <CardGrid {...section} />;
        case 'quotes': {
            const all = await getTestimonials();
            const testimonials = (section.testimonials ?? []).flatMap(id => all.find(x => x.id === id) ?? []);

            return (
                <section className='bg-base-200'>
                    <div className='container-page section'>
                        {section.title && <h2 className='title-large mb-10 text-center'>{section.title}</h2>}
                        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
                            {testimonials.map(testimonial => (
                                <Quote key={testimonial.id} testimonial={testimonial} />
                            ))}
                        </div>
                    </div>
                </section>
            );
        }
        case 'image-text':
            return (
                <section className='container-page section flex max-w-4xl flex-col items-center gap-10 md:flex-row md:items-start'>
                    <Photo id={section.image?.[0]} alt={section.imageAlt} className='w-36 shrink-0' />
                    <div>
                        <h2 className='mb-3 text-3xl'>{section.title}</h2>
                        {section.text && <RichText html={section.text} />}
                        <Buttons buttons={section.buttons} className='mt-6' />
                    </div>
                </section>
            );
        case 'call-to-action':
            return (
                <section className='container-page py-8'>
                    <div className='rounded-box flex flex-col items-center gap-6 p-8 shadow-xl md:flex-row md:justify-between'>
                        <div className='max-w-2xl'>
                            <h2 className='text-2xl'>{section.title}</h2>
                            {section.subtitle && <p className='font-semibold'>{section.subtitle}</p>}
                            {section.text && <p className='mt-2'>{section.text}</p>}
                        </div>
                        <Buttons buttons={section.buttons} />
                    </div>
                </section>
            );
        case 'rich-text':
            return (
                <section className='container-page section flex justify-center text-center'>
                    <RichText html={section.text} />
                </section>
            );
        case 'post-list':
            return (
                <section className='container-page section max-w-4xl'>
                    <div className='flex flex-wrap items-end justify-between gap-4'>
                        <h2 className='title-large'>{section.title}</h2>
                        {section.linkLabel && (
                            <Link href='/blog' className='link text-link font-medium'>
                                {section.linkLabel}
                            </Link>
                        )}
                    </div>
                    {(await getPosts()).slice(0, section.limit).map(post => (
                        <PostItem key={post.id} post={post} />
                    ))}
                </section>
            );
        case 'plan-list':
            return (
                <section id={section.anchor} className='container-page section scroll-mt-20'>
                    <h2 className='title-large mb-10 text-center'>{section.title}</h2>
                    <Plans plans={await getPlans()} />
                </section>
            );
        case 'faq-list':
            return (
                <section className='container-page section max-w-4xl'>
                    <h2 className='title-large mb-8 text-center'>{section.title}</h2>
                    {(await getFaqs()).map(faq => (
                        <details key={faq.id} className='collapse-plus border-base-300 collapse rounded-none border-b'>
                            <summary className='collapse-title text-heading px-0 pr-10 text-lg font-medium'>{faq.question}</summary>
                            <p className='collapse-content px-0 break-words'>{faq.answer}</p>
                        </details>
                    ))}
                </section>
            );
        default:
            // Editors can already use a new section before the website knows it.
            return null;
    }
}

function CardGrid({ title, intro, anchor, style, cards = [] }: Extract<Section, { schemaName: 'card-grid' }>) {
    const columns = style === 'compare' ? 'sm:grid-cols-2 lg:grid-cols-5' : style === 'support' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';

    return (
        <section id={anchor} className='container-page section scroll-mt-20'>
            <h2 className='title-large text-center'>{title}</h2>
            {intro && <RichText html={intro} className='mx-auto mt-3 text-center' />}
            <div className={`mt-10 grid gap-8 ${columns}`}>
                {cards.map(card => (
                    <CardView key={card.title} card={card} style={style} />
                ))}
            </div>
        </section>
    );
}

function CardView({ card, style }: { card: Card; style?: string }) {
    const isPricing = style === 'pricing';
    const isCentered = style === 'compare' || style === 'support';

    return (
        <article
            className={`flex flex-col gap-3 ${isCentered ? 'items-center text-center' : ''} ${isPricing || style === 'compare' ? 'rounded-box p-6 shadow-lg' : ''}`}
        >
            <Photo id={card.image?.[0]} className={style === 'support' ? 'h-40 w-auto' : 'size-16 object-contain'} />
            <h3 className='text-xl'>
                {card.title} {card.badge && <span className='badge badge-primary badge-sm align-middle'>{card.badge}</span>}
            </h3>
            {card.subtitle && <p className={isPricing ? 'text-heading text-2xl' : 'text-heading font-semibold'}>{card.subtitle}</p>}
            {card.text && <RichText html={card.text} />}
            {card.linkUrl && (
                <Link href={card.linkUrl} className='btn btn-outline btn-secondary text-base-content mt-auto rounded-full uppercase hover:text-white'>
                    {card.linkLabel || card.title}
                    {style === 'compare' && <span className='sr-only'>: {card.title}</span>}
                </Link>
            )}
        </article>
    );
}
