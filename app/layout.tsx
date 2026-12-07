import type { Metadata } from "next";
import { Gabarito } from "next/font/google";
import "./globals.css";
import { site } from '@/lib/site';
import ParticlesComponent from "@/utils/Particles";
import NavBar from "@/components/NavBar";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import Loading from "./loading";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const gabarito = Gabarito({ subsets: ["latin"] });

const description =
  'Youness Jellouli, full-stack developer and Tech Lead in Casablanca, Morocco. I design, build and launch websites, web apps, SaaS products and Shopify stores with Next.js, React, TypeScript, NestJS, Laravel and PostgreSQL. Freelance for clients in Morocco, France and worldwide.';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: {
    default: 'Youness Jellouli | Full-Stack Developer & Freelance Web Developer in Morocco',
    template: '%s | Youness Jellouli',
  },
  description,
  applicationName: 'Youness Jellouli',
  authors: [{ name: 'Youness Jellouli', url: site }],
  creator: 'Youness Jellouli',
  keywords: [
    'Youness Jellouli', 'Jellouli', 'jellyouness', 'full-stack developer', 'freelance developer', 'freelance web developer Morocco',
    'développeur web freelance Maroc', 'développeur full-stack Casablanca', 'web developer Casablanca', 'Next.js developer', 'React developer',
    'TypeScript developer', 'NestJS developer', 'Laravel developer', 'Shopify developer', 'SaaS development', 'web app development',
    'website for small business', 'Tech Lead', 'hire a developer', 'MVP development',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: site,
    siteName: 'Youness Jellouli',
    title: 'Youness Jellouli | Full-Stack Developer, from idea to live product',
    description,
    locale: 'en_US',
    alternateLocale: ['fr_FR'],
    images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: 'Youness Jellouli, full-stack developer' }],
  },
  twitter: { card: 'summary_large_image', title: 'Youness Jellouli | Full-Stack Developer', description, images: ['/og-image.webp'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into Vercel env vars to verify ownership.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
  category: 'technology',
};

// Structured data for Google rich results. No employer names here on purpose (see components/Company.tsx).
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${site}/#person`,
      name: 'Youness Jellouli',
      alternateName: ['Youness JELLOULI', 'JellYouness', 'jellyouness'],
      url: site,
      image: `${site}/jellyouness.png`,
      jobTitle: 'Full-Stack Developer and Tech Lead',
      description,
      address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' },
      nationality: 'Moroccan',
      knowsLanguage: ['en', 'fr', 'ar'],
      knowsAbout: [
        'Full-stack web development', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'NestJS', 'Laravel', 'PHP',
        'PostgreSQL', 'MySQL', 'Supabase', 'Prisma', 'Redis', 'Docker', 'CI/CD', 'Tailwind CSS', 'React Native', 'Shopify',
        'SaaS development', 'REST APIs', 'Stripe payments', 'UI/UX design', 'Python',
      ],
      sameAs: ['https://github.com/JellYouness', 'https://www.linkedin.com/in/youness-jellouli/'],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${site}/#service`,
      name: 'Youness Jellouli, freelance full-stack developer',
      url: site,
      image: `${site}/og-image.webp`,
      description: 'Websites, web apps, SaaS products and Shopify stores, designed, built and launched by one developer.',
      founder: { '@id': `${site}/#person` },
      areaServed: ['Morocco', 'France', 'Worldwide'],
      address: { '@type': 'PostalAddress', addressLocality: 'Casablanca', addressCountry: 'MA' },
      serviceType: ['Website development', 'Web application development', 'SaaS development', 'Shopify store development', 'MVP development', 'UI/UX design'],
    },
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: site,
      name: 'Youness Jellouli',
      publisher: { '@id': `${site}/#person` },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={gabarito.className}>
        <ThemeProvider attribute="class">
          <Suspense fallback={<Loading />}>
            <NavBar />
            <div className="z-20">{children}</div>
            <div className="fixed top-0 w-full z-[-1] opacity-50 dark:opacity-30">
              <ParticlesComponent />
            </div>
            {/* Black layer over the background (particles), under the content */}
            <div aria-hidden className="fixed inset-0 z-[-1] dark:bg-black/20 pointer-events-none" />
            {/* Analytics and SpeedInsights components*/}
            <Analytics />
            <SpeedInsights />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
