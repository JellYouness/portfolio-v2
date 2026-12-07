import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// PDFs stay crawlable on purpose: a crawler must fetch them to see their X-Robots-Tag noindex (next.config.mjs).
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
        sitemap: `${site}/sitemap.xml`,
        host: site
    };
}
