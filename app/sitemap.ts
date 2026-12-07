import type { MetadataRoute } from 'next';
import { getCaseStudies } from '@/lib/db';
import { services, serviceIn } from '@/lib/services';
import { site } from '@/lib/site';
import { slug } from '@/lib/slug';

export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

// Every page exists in English and French: one entry per language, each listing both as hreflang alternates.
const pair = (en: string, fr: string, rest: Omit<Entry, 'url' | 'alternates'>): Entry[] => {
    const languages = { en: `${site}${en}`, fr: `${site}${fr}` };
    return [
        { url: languages.en, alternates: { languages }, ...rest },
        { url: languages.fr, alternates: { languages }, ...rest }
    ];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await getCaseStudies();
    return [
        ...pair('', '/fr', { lastModified: new Date(), changeFrequency: 'weekly', priority: 1 }),
        ...pair('/resume', '/fr/resume', { lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 }),
        ...services.en.flatMap((s) => pair(`/services/${s.slug}`, `/fr/services/${serviceIn('fr', s.key).slug}`, { changeFrequency: 'monthly', priority: 0.9 })),
        ...projects.flatMap((p) => pair(`/projects/${slug(p.name)}`, `/fr/projects/${slug(p.name)}`, { changeFrequency: 'monthly', priority: 0.7 }))
    ];
}
