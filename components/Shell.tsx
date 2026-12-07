import { Gabarito } from 'next/font/google';
import { Suspense } from 'react';
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import ParticlesComponent from '@/utils/Particles';
import NavBar from '@/components/NavBar';
import { LangProvider } from '@/components/LangProvider';
import type { Lang } from '@/lib/i18n';
import { siteJsonLd } from '@/lib/seo';

const gabarito = Gabarito({ subsets: ['latin'] });

// The <html> of both root layouts: app/(en)/layout.tsx and app/fr/layout.tsx.
const Shell = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
    <html lang={lang} suppressHydrationWarning>
        <head>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(lang)) }} />
        </head>
        <body className={gabarito.className}>
            <ThemeProvider attribute="class">
                <LangProvider lang={lang}>
                    <Suspense fallback={<div className="flex h-screen items-center justify-center">{lang === 'fr' ? 'Chargement...' : 'Loading...'}</div>}>
                        <NavBar />
                        <div className="z-20">{children}</div>
                        <div className="fixed top-0 w-full z-[-1] opacity-50 dark:opacity-30">
                            <ParticlesComponent />
                        </div>
                        {/* Black layer over the background (particles), under the content */}
                        <div aria-hidden className="fixed inset-0 z-[-1] dark:bg-black/20 pointer-events-none" />
                        <Analytics />
                        <SpeedInsights />
                    </Suspense>
                </LangProvider>
            </ThemeProvider>
        </body>
    </html>
);

export default Shell;
