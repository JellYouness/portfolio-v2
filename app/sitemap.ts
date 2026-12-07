import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: site, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
        { url: `${site}/resume`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 }
    ];
}
