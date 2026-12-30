import 'server-only';

import { cache } from 'react';
import { getClient, REVALIDATE_SECONDS } from './squidex';

export interface Button {
    label: string;
    url: string;
    style?: string;
}

export interface Link {
    group?: string;
    label: string;
    url: string;
}

export interface Settings {
    name: string;
    logo?: string[];
    logoText: string;
    logoTextEnd?: string;
    menu?: Link[];
    buttons?: Button[];
    footer?: Link[];
    ctaTitle: string;
    ctaText: string;
    ctaLabel: string;
    ctaUrl: string;
}

export interface Labels {
    blogTitle: string;
    lastUpdate: string;
    home: string;
    blog: string;
    backToAll: string;
    previousPost: string;
    nextPost: string;
    olderPosts: string;
    olderPostsUrl: string;
}

export interface Testimonial {
    id: string;
    text: string;
    name: string;
    company?: string;
    photo?: string[];
    logo?: string[];
    url?: string;
}

export interface Post {
    id: string;
    title: string;
    slug: string;
    summary: string;
    published: string;
    readTime?: string;
    externalUrl?: string;
    parts?: { text?: string; image?: string[]; imageAlt?: string }[];
}

export interface Comparison {
    id: string;
    title: string;
    slug: string;
    intro: string;
    offers?: { name: string; text: string }[];
    priceNote?: string;
    body: string;
}

export interface Plan {
    id: string;
    name: string;
    order?: number;
    badge?: string;
    price: string;
    period?: string;
    yearly?: string;
    points?: string[];
    missing?: string[];
    buttonLabel: string;
    buttonUrl: string;
    note?: string;
    noteImage?: string[];
}

export interface Faq {
    id: string;
    question: string;
    answer: string;
    order?: number;
}

export interface Card {
    image?: string[];
    title: string;
    badge?: string;
    subtitle?: string;
    text?: string;
    linkLabel?: string;
    linkUrl?: string;
}

export type Section =
    | {
          schemaName: 'hero';
          badge?: string;
          eyebrow?: string;
          title: string;
          highlight?: string;
          titleEnd?: string;
          highlightEnd?: string;
          text?: string;
          buttons?: Button[];
          points?: string[];
          image?: string[];
          imageAlt?: string;
      }
    | { schemaName: 'card-grid'; title: string; intro?: string; anchor?: string; style?: string; cards?: Card[] }
    | { schemaName: 'quotes'; title?: string; testimonials?: string[] }
    | { schemaName: 'image-text'; title: string; text?: string; image?: string[]; imageAlt?: string; buttons?: Button[] }
    | { schemaName: 'call-to-action'; title: string; subtitle?: string; text?: string; buttons?: Button[] }
    | { schemaName: 'rich-text'; text: string }
    | {
          schemaName: 'feature-group';
          title: string;
          anchor: string;
          menuLabel: string;
          intro?: string;
          items?: { title: string; badge?: string; image?: string[]; text: string }[];
      }
    | { schemaName: 'post-list'; title: string; limit?: number; linkLabel?: string }
    | { schemaName: 'plan-list'; title: string; anchor?: string }
    | { schemaName: 'faq-list'; title: string };

export interface Page {
    id: string;
    title: string;
    slug: string;
    description?: string;
    intro?: string;
    showCta?: boolean;
    sections?: Section[];
}

// The website is small, so all published contents of a schema are loaded with one request.
const getAll = cache(async (schema: string) => {
    const { items } = await getClient().contents.getContents(schema, { flatten: true, $top: 200 }, {
        next: { revalidate: REVALIDATE_SECONDS, tags: [schema] },
    } as RequestInit);

    return items.map(x => ({ ...x.data, id: x.id }));
});

const byOrder = (a: { order?: number }, b: { order?: number }) => (a.order ?? 0) - (b.order ?? 0);

export const getPages = () => getAll('pages') as Promise<Page[]>;

export const getTestimonials = () => getAll('testimonials') as Promise<Testimonial[]>;

export const getComparisons = () => getAll('comparisons') as Promise<Comparison[]>;

export const getPlans = async () => ((await getAll('plans')) as Plan[]).sort(byOrder);

export const getFaqs = async () => ((await getAll('faqs')) as Faq[]).sort(byOrder);

export const getPosts = async () => ((await getAll('posts')) as Post[]).sort((a, b) => b.published.localeCompare(a.published));

export async function getSettings() {
    const [settings] = (await getAll('settings')) as Settings[];

    return settings;
}

export async function getLabels() {
    const [labels] = (await getAll('labels')) as Labels[];

    return labels;
}
