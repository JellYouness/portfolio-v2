import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Footer from '@/components/Footer';
import { Credit } from '@/components/Company';
import { StackLine } from '@/components/TechLogo';
import { hand } from '@/components/hand';
import { getCaseStudies, localizeProject, type Project } from '@/lib/db';
import { localPath, tr, type Lang } from '@/lib/i18n';
import { alternates } from '@/lib/seo';
import { site } from '@/lib/site';
import { slug } from '@/lib/slug';
import { isWebReady } from '@/lib/utils';

// Rendered by app/(en)/projects/[slug] and app/fr/projects/[slug]. Slugs are the same in both languages.
export type Props = { params: Promise<{ slug: string }> };

const find = async (s: string, lang: Lang) => {
    const all = (await getCaseStudies()).map((p) => localizeProject(p, lang));
    return { project: all.find((p) => slug(p.name) === s), others: all.filter((p) => slug(p.name) !== s) };
};

export const projectParams = async () => (await getCaseStudies()).map((p) => ({ slug: slug(p.name) }));

// "Built at SBS Data Factory" style credits stay out of titles and descriptions (see components/Company.tsx).
const describe = (p: Project) => {
    const text = `${p.need} ${p.built}`.replace(/\s+/g, ' ').trim();
    return text.length > 158 ? `${text.slice(0, 155).replace(/\s\S*$/, '')}...` : text;
};

export const projectMetadata = async (lang: Lang, { params }: Props): Promise<Metadata> => {
    const { project: p } = await find((await params).slug, lang);
    if (!p) return {};
    const en = `/projects/${slug(p.name)}`;
    const path = localPath(lang, en);
    const title = lang === 'fr' ? `${p.name} : ${p.kind} en ${p.stack.slice(0, 2).join(' et ')}` : `${p.name}: ${p.kind} built with ${p.stack.slice(0, 2).join(' and ')}`;
    return {
        title,
        description: describe(p),
        keywords: [p.name, p.kind, ...p.stack, tr(lang, 'case study'), 'Youness Jellouli'],
        alternates: alternates(lang, en, localPath('fr', en)),
        openGraph: { type: 'article', url: path, siteName: 'Youness Jellouli', title, description: describe(p), locale: lang === 'fr' ? 'fr_FR' : 'en_US', images: [{ url: p.image, alt: `${p.name} ${tr(lang, 'homepage')}` }] },
        twitter: { card: 'summary_large_image', title, description: describe(p), images: [p.image] }
    };
};

export const ProjectPage = async ({ lang, params }: Props & { lang: Lang }) => {
    const { project: p, others } = await find((await params).slug, lang);
    if (!p) notFound();
    const t = (x: string) => tr(lang, x);
    const h = (x: string) => localPath(lang, x);
    const url = `${site}${h(`/projects/${slug(p.name)}`)}`;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CreativeWork',
                '@id': `${url}#work`,
                name: p.name,
                headline: `${p.name}: ${p.kind}`,
                description: describe(p),
                url,
                image: `${site}${p.image}`,
                keywords: p.stack.join(', '),
                creator: { '@id': `${site}/#person` },
                ...(p.href ? { sameAs: p.href } : {})
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: t('Work'), item: `${site}${h('/#Projects')}` },
                    { '@type': 'ListItem', position: 2, name: p.name, item: url }
                ]
            }
        ]
    };

    return (
        <>
            <main
                style={{ '--accent': p.accent, '--ink': p.accent_ink, '--ink-d': p.accent_ink_dark } as React.CSSProperties}
                className="mx-auto w-11/12 max-w-6xl pt-32 pb-24 [--accent-ink:var(--ink)] dark:[--accent-ink:var(--ink-d)]"
            >
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

                <Link href={h('/#Projects')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-[var(--accent-ink)] dark:text-gray-300">
                    <ArrowLeft className="h-4 w-4" aria-hidden /> {t('All work')}
                </Link>

                <header className="mt-8 max-w-3xl">
                    <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-7xl">{p.name}</h1>
                    <p className="mt-4 text-xl font-semibold text-[var(--accent-ink)] sm:text-2xl">
                        {p.kind} · {p.year}
                    </p>
                    {p.credit && (
                        <p className="mt-2 text-gray-500 dark:text-gray-400">
                            <Credit text={p.credit} size="h-5 w-5 text-[9px]" />
                        </p>
                    )}
                </header>

                <figure className="relative mt-12">
                    <a
                        href={p.href ?? undefined}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={p.href ? `${t('Open')} ${p.label} ${t('in a new tab')}` : undefined}
                        className="group block overflow-hidden rounded-2xl border-2 border-[var(--accent)] bg-white shadow-2xl shadow-gray-900/10 dark:bg-gray-900 dark:shadow-black/40"
                    >
                        <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-2.5 dark:border-gray-700">
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map((i) => (
                                    <span key={i} className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-600" />
                                ))}
                            </div>
                            <span className="truncate rounded-full bg-gray-100 px-3 py-0.5 text-xs text-gray-500 dark:bg-gray-800 dark:text-gray-400">{p.label}</span>
                            {p.href && (
                                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-gray-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                            )}
                        </div>
                        <Image src={p.image} unoptimized={isWebReady(p.image)} alt={`${p.name} ${t('homepage')}`} width={1600} height={1000} priority sizes="(min-width: 1152px) 1152px, 92vw" className="h-auto w-full" />
                    </a>
                    {p.note && (
                        <span
                            aria-hidden
                            className={`${hand.className} pointer-events-none absolute -bottom-5 right-5 -rotate-3 rounded-full bg-[var(--accent)] px-5 py-1.5 text-2xl leading-none text-white shadow-lg shadow-black/25`}
                        >
                            {p.note}
                        </span>
                    )}
                </figure>

                <div className="mt-20 grid gap-14 lg:grid-cols-12">
                    <dl className="flex flex-col gap-10 lg:col-span-7">
                        {[
                            [t('the need'), p.need],
                            [t('what I built'), p.built]
                        ].map(([label, text]) => (
                            <div key={label}>
                                <dt className={`${hand.className} text-4xl leading-none text-[var(--accent-ink)] sm:text-5xl`}>{label}</dt>
                                <dd className="mt-3 max-w-[65ch] text-lg leading-relaxed text-gray-700 dark:text-gray-200">{text}</dd>
                            </div>
                        ))}
                    </dl>

                    <aside className="flex flex-col gap-8 lg:col-span-5">
                        <div>
                            <h2 className={`${hand.className} text-4xl leading-none text-[var(--accent-ink)] sm:text-5xl`}>{t('the stack')}</h2>
                            <div className="mt-4">
                                <StackLine stack={p.stack} dot="text-[var(--accent)]" />
                            </div>
                        </div>
                        {p.href && (
                            <a
                                href={p.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex w-fit items-center gap-1 border-b-2 border-[var(--accent)] pb-0.5 text-lg font-semibold transition-colors hover:text-[var(--accent-ink)]"
                            >
                                {t('Visit')} {p.label}
                                <ArrowUpRight className="h-4 w-4" aria-hidden />
                            </a>
                        )}
                    </aside>
                </div>

                <section className="mt-28 flex flex-col items-center gap-4 text-center">
                    <h2 className="text-4xl font-semibold [text-wrap:balance] sm:text-5xl">{lang === 'fr' ? `Besoin de quelque chose comme ${p.name} ?` : `Need something like ${p.name}?`}</h2>
                    <p className="max-w-xl text-lg text-gray-600 dark:text-gray-300">{t('Tell me what you have in mind. I reply within a day.')}</p>
                    <Link href={h('/#Contact')} className="btn mt-2 text-lg">
                        {t('Tell me your idea')}
                    </Link>
                </section>

                {others.length > 0 && (
                    <nav aria-label={t('More case studies')} className="mt-28">
                        <h2 className="text-2xl font-semibold sm:text-3xl">{t('More case studies')}</h2>
                        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {others.map((o) => (
                                <li key={o.id}>
                                    <Link href={h(`/projects/${slug(o.name)}`)} className="group block">
                                        <div className="relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-gray-100 transition duration-300 group-hover:border-primary-main dark:border-gray-700 dark:bg-gray-800">
                                            <Image
                                                src={o.image}
                                                unoptimized={isWebReady(o.image)}
                                                alt={`${o.name} ${t('homepage')}`}
                                                fill
                                                sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                                                className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                                            />
                                        </div>
                                        <p className="mt-3 font-semibold group-hover:text-primary-main">{o.name}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{o.kind}</p>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </main>
            <Footer lang={lang} />
        </>
    );
};

