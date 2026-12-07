import type { Metadata } from 'next';
import type { Lang } from './i18n';
import { site } from './site';

export const ogImage = { url: '/og-image.webp', width: 1200, height: 630, alt: 'Youness Jellouli, full-stack developer' };

/** Canonical + hreflang for one page, seen from `lang`. */
export const alternates = (lang: Lang, en: string, fr: string): Metadata['alternates'] => ({
    canonical: lang === 'fr' ? fr : en,
    languages: { en, fr, 'x-default': en }
});

const copy = {
    en: {
        title: 'Youness Jellouli | Full-Stack Developer & Freelance Web Developer in Morocco',
        ogTitle: 'Youness Jellouli | Full-Stack Developer, from idea to live product',
        twTitle: 'Youness Jellouli | Full-Stack Developer',
        description:
            'Youness Jellouli, full-stack developer and Tech Lead in Casablanca, Morocco. I design, build and launch websites, web apps, SaaS products and Shopify stores with Next.js, React, TypeScript, NestJS, Laravel and PostgreSQL. Freelance for clients in Morocco, France and worldwide.',
        keywords: [
            'Youness Jellouli', 'Jellouli', 'jellyouness', 'full-stack developer', 'freelance developer', 'freelance web developer Morocco',
            'web developer Casablanca', 'Next.js developer', 'React developer', 'TypeScript developer', 'NestJS developer', 'Laravel developer',
            'Shopify developer', 'SaaS development', 'web app development', 'website for small business', 'Tech Lead', 'hire a developer', 'MVP development'
        ],
        jobTitle: 'Full-Stack Developer and Tech Lead',
        serviceName: 'Youness Jellouli, freelance full-stack developer',
        serviceDescription: 'Websites, web apps, SaaS products and Shopify stores, designed, built and launched by one developer.',
        serviceTypes: ['Website development', 'Web application development', 'SaaS development', 'Shopify store development', 'MVP development', 'UI/UX design'],
        locale: 'en_US',
        altLocale: 'fr_FR'
    },
    fr: {
        title: 'Youness Jellouli | Développeur Full-Stack et Développeur Web Freelance au Maroc',
        ogTitle: "Youness Jellouli | Développeur Full-Stack, de l'idée au produit en ligne",
        twTitle: 'Youness Jellouli | Développeur Full-Stack',
        description:
            'Youness Jellouli, développeur full-stack et Tech Lead à Casablanca, Maroc. Je conçois, développe et mets en ligne sites web, applications web, SaaS et boutiques Shopify avec Next.js, React, TypeScript, NestJS, Laravel et PostgreSQL. Freelance pour des clients au Maroc, en France et partout ailleurs.',
        keywords: [
            'Youness Jellouli', 'Jellouli', 'jellyouness', 'développeur full-stack', 'développeur web freelance', 'développeur web freelance Maroc',
            'développeur web Casablanca', 'création site web Maroc', 'création site internet Casablanca', 'développeur Next.js', 'développeur React',
            'développeur Laravel', 'développeur Shopify Maroc', 'création boutique Shopify', 'développement application web', 'développement SaaS',
            'site vitrine', 'Tech Lead', 'MVP'
        ],
        jobTitle: 'Développeur Full-Stack et Tech Lead',
        serviceName: 'Youness Jellouli, développeur full-stack freelance',
        serviceDescription: 'Sites web, applications web, SaaS et boutiques Shopify, conçus, développés et mis en ligne par un seul développeur.',
        serviceTypes: ['Création de site web', "Développement d'application web", 'Développement SaaS', 'Création de boutique Shopify', 'Développement de MVP', 'Design UI/UX'],
        locale: 'fr_FR',
        altLocale: 'en_US'
    }
};

export const siteMetadata = (lang: Lang): Metadata => {
    const c = copy[lang];
    const home = lang === 'fr' ? `${site}/fr` : site;
    return {
        metadataBase: new URL(site),
        title: { default: c.title, template: '%s | Youness Jellouli' },
        description: c.description,
        applicationName: 'Youness Jellouli',
        authors: [{ name: 'Youness Jellouli', url: site }],
        creator: 'Youness Jellouli',
        keywords: c.keywords,
        alternates: alternates(lang, '/', '/fr'),
        openGraph: { type: 'website', url: home, siteName: 'Youness Jellouli', title: c.ogTitle, description: c.description, locale: c.locale, alternateLocale: [c.altLocale], images: [ogImage] },
        twitter: { card: 'summary_large_image', title: c.twTitle, description: c.description, images: [ogImage.url] },
        robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
        // Paste the codes from Google Search Console / Bing Webmaster Tools into Vercel env vars to verify ownership.
        verification: {
            google: process.env.GOOGLE_SITE_VERIFICATION,
            other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined
        },
        category: 'technology'
    };
};

// Structured data for Google rich results. No employer names here on purpose (see components/Company.tsx).
export const siteJsonLd = (lang: Lang) => {
    const c = copy[lang];
    const home = lang === 'fr' ? `${site}/fr` : site;
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': `${site}/#person`,
                name: 'Youness Jellouli',
                alternateName: ['Youness JELLOULI', 'JellYouness', 'jellyouness'],
                url: site,
                image: `${site}/jellyouness.png`,
                jobTitle: c.jobTitle,
                description: c.description,
                address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' },
                nationality: 'Moroccan',
                knowsLanguage: ['en', 'fr', 'ar'],
                knowsAbout: [
                    'Full-stack web development', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'NestJS', 'Laravel', 'PHP',
                    'PostgreSQL', 'MySQL', 'Supabase', 'Prisma', 'Redis', 'Docker', 'CI/CD', 'Tailwind CSS', 'React Native', 'Shopify',
                    'SaaS development', 'REST APIs', 'Stripe payments', 'UI/UX design', 'Python'
                ],
                sameAs: ['https://github.com/JellYouness', 'https://www.linkedin.com/in/youness-jellouli/']
            },
            {
                '@type': 'ProfessionalService',
                '@id': `${home}/#service`,
                name: c.serviceName,
                url: home,
                image: `${site}/og-image.webp`,
                description: c.serviceDescription,
                founder: { '@id': `${site}/#person` },
                areaServed: ['Morocco', 'France', 'Worldwide'],
                address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' },
                serviceType: c.serviceTypes,
                inLanguage: lang
            },
            {
                '@type': 'WebSite',
                '@id': `${home}/#website`,
                url: home,
                name: 'Youness Jellouli',
                publisher: { '@id': `${site}/#person` },
                inLanguage: lang
            }
        ]
    };
};

export const resumeMetadata = (lang: Lang): Metadata => {
    const fr = lang === 'fr';
    const title = fr ? 'CV : Tech Lead et Développeur Full-Stack' : 'Resume: Tech Lead & Full-Stack Developer';
    const description = fr
        ? 'CV de Youness Jellouli, Tech Lead et développeur full-stack à Casablanca : expérience, projets livrés, compétences (Next.js, React, TypeScript, NestJS, Laravel, PostgreSQL) et formation.'
        : 'Resume of Youness Jellouli, Tech Lead and full-stack developer in Casablanca: experience, shipped projects, skills (Next.js, React, TypeScript, NestJS, Laravel, PostgreSQL) and education.';
    return {
        title,
        description,
        alternates: alternates(lang, '/resume', '/fr/resume'),
        // openGraph replaces the layout's, so the image is repeated here.
        openGraph: { url: fr ? '/fr/resume' : '/resume', type: 'profile', siteName: 'Youness Jellouli', locale: fr ? 'fr_FR' : 'en_US', images: [ogImage] }
    };
};
