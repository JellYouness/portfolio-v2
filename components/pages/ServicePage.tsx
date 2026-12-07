import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react';
import Footer from '@/components/Footer';
import { StackLine } from '@/components/TechLogo';
import { hand } from '@/components/hand';
import { getProjects, localizeProject, type Project } from '@/lib/db';
import { localPath, tr, type Lang } from '@/lib/i18n';
import { alternates, ogImage } from '@/lib/seo';
import { serviceIn, services, steps } from '@/lib/services';
import { site } from '@/lib/site';
import { hasCaseStudy, slug } from '@/lib/slug';

// Rendered by app/(en)/services/[slug] and app/fr/services/[slug].
export type Props = { params: Promise<{ slug: string }> };

const paths = (key: string) => ({ en: `/services/${serviceIn('en', key).slug}`, fr: `/fr/services/${serviceIn('fr', key).slug}` });

export const serviceParams = (lang: Lang) => services[lang].map((s) => ({ slug: s.slug }));

export const serviceMetadata = async (lang: Lang, { params }: Props): Promise<Metadata> => {
    const { slug: key } = await params;
    const s = services[lang].find((x) => x.slug === key);
    if (!s) return {};
    const { en, fr } = paths(s.key);
    const path = lang === 'fr' ? fr : en;
    return {
        title: s.metaTitle,
        description: s.description,
        alternates: alternates(lang, en, fr),
        openGraph: { type: 'website', url: path, siteName: 'Youness Jellouli', title: s.metaTitle, description: s.description, locale: lang === 'fr' ? 'fr_FR' : 'en_US', images: [ogImage] },
        twitter: { card: 'summary_large_image', title: s.metaTitle, description: s.description, images: [ogImage.url] }
    };
};

const label = `${hand.className} text-4xl leading-none text-[var(--accent-ink)] sm:text-5xl`;

export const ServicePage = async ({ lang, params }: Props & { lang: Lang }) => {
    const { slug: key } = await params;
    const s = services[lang].find((x) => x.slug === key);
    const t = (x: string) => tr(lang, x);
    const h = (x: string) => localPath(lang, x);
    if (!s) notFound();
    const all = (await getProjects()).map((p) => localizeProject(p, lang));
    const work = s.projects.map((n) => all.find((p) => p.name === n)).filter((p): p is Project => p !== undefined);
    const url = `${site}${paths(s.key)[lang]}`;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Service',
                '@id': `${url}#service`,
                name: s.title,
                serviceType: s.title,
                description: s.description,
                url,
                provider: { '@id': `${site}/#person` },
                areaServed: ['Morocco', 'France', 'Worldwide'],
                hasOfferCatalog: { '@type': 'OfferCatalog', name: s.title, itemListElement: s.includes.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })) }
            },
            {
                '@type': 'FAQPage',
                mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: t('Services'), item: `${site}${h('/#About')}` },
                    { '@type': 'ListItem', position: 2, name: s.title, item: url }
                ]
            }
        ]
    };

    return (
        <>
            <main
                style={{ '--accent': s.accent, '--ink': s.accentInk, '--ink-d': s.accentInkDark } as React.CSSProperties}
                className="mx-auto w-11/12 max-w-6xl pt-32 pb-24 [--accent-ink:var(--ink)] dark:[--accent-ink:var(--ink-d)]"
            >
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

                <Link href={h('/#About')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-[var(--accent-ink)] dark:text-gray-300">
                    <ArrowLeft className="h-4 w-4" aria-hidden /> {t('All services')}
                </Link>

                <header className="mt-8 max-w-4xl">
                    <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.03em] [text-wrap:balance] sm:text-7xl">
                        <span className="border-b-[6px] border-[var(--accent)]">{s.title}</span>
                    </h1>
                    <div className="mt-10 flex max-w-[65ch] flex-col gap-4 text-lg leading-relaxed text-gray-700 dark:text-gray-200 sm:text-xl">
                        {s.intro.map((t) => (
                            <p key={t}>{t}</p>
                        ))}
                    </div>
                    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <Link href={h('/#Contact')} className="btn text-lg">
                            {t('Tell me your idea')}
                        </Link>
                        <span className={`${hand.className} -rotate-2 text-2xl text-gray-600 dark:text-gray-300`}>{t('reply within 24 hours')}</span>
                    </div>
                </header>

                <section className="mt-28">
                    <h2 className={label}>{t('what you get')}</h2>
                    <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                        {s.includes.map(([name, text]) => (
                            <div key={name} className="border-t-2 border-[var(--accent)] pt-4">
                                <dt className="text-xl font-bold">{name}</dt>
                                <dd className="mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{text}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-12">
                        <p className="mb-3 font-semibold">{t('Built with')}</p>
                        <StackLine stack={s.stack} dot="text-[var(--accent)]" />
                    </div>
                </section>

                <section className="mt-28">
                    <h2 className={label}>{t('how it runs')}</h2>
                    <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {steps(lang).map(([title, body], i) => (
                            <li key={title}>
                                <p className="flex items-baseline gap-3">
                                    <span className={`${hand.className} text-4xl leading-none text-[var(--accent-ink)]`}>{i + 1}</span>
                                    <span className="text-xl font-bold">{title}</span>
                                </p>
                                <p className="mt-2 leading-relaxed text-gray-600 dark:text-gray-300">{body}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                {(work.length > 0 || s.extraWork) && (
                    <section className="mt-28">
                        <h2 className={label}>{t("work I've shipped")}</h2>
                        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {work.map((p) => {
                                const inner = (
                                    <>
                                        <div className="relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-gray-100 transition duration-300 group-hover:border-[var(--accent)] dark:border-gray-700 dark:bg-gray-800">
                                            <Image
                                                src={p.image}
                                                alt={`${p.name} ${t('homepage')}`}
                                                fill
                                                sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                                                className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                                            />
                                        </div>
                                        <p className="mt-3 flex items-center gap-1 font-semibold group-hover:text-[var(--accent-ink)]">
                                            {p.name}
                                            {!hasCaseStudy(p) && p.href && <ArrowUpRight className="h-4 w-4" aria-hidden />}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{p.kind}</p>
                                    </>
                                );
                                return (
                                    <li key={p.id}>
                                        {hasCaseStudy(p) ? (
                                            <Link href={h(`/projects/${slug(p.name)}`)} className="group block">
                                                {inner}
                                            </Link>
                                        ) : p.href ? (
                                            <a href={p.href} target="_blank" rel="noreferrer" className="group block">
                                                {inner}
                                            </a>
                                        ) : (
                                            <div className="group">{inner}</div>
                                        )}
                                    </li>
                                );
                            })}
                            {s.extraWork && (
                                <li>
                                    <a href={s.extraWork.href} target="_blank" rel="noreferrer" className="group flex flex-col gap-1 border-t-2 border-[var(--accent)] pt-4">
                                        <span className="flex items-center gap-1 text-xl font-bold group-hover:text-[var(--accent-ink)]">
                                            {s.extraWork.name}
                                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">
                                            {s.extraWork.kind} · {s.extraWork.label}
                                        </span>
                                    </a>
                                </li>
                            )}
                        </ul>
                    </section>
                )}

                <section className="mt-28 max-w-3xl">
                    <h2 className={label}>{t('questions')}</h2>
                    <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
                        {s.faq.map(([q, a]) => (
                            <details key={q} className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                                    <h3>{q}</h3>
                                    <Plus className="h-5 w-5 shrink-0 text-[var(--accent-ink)] transition-transform duration-300 group-open:rotate-45" aria-hidden />
                                </summary>
                                <p className="mt-3 max-w-[65ch] leading-relaxed text-gray-600 dark:text-gray-300">{a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="mt-28 flex flex-col items-center gap-4 text-center">
                    <h2 className="text-4xl font-semibold [text-wrap:balance] sm:text-5xl">{t('Have a project in mind?')}</h2>
                    <p className="max-w-xl text-lg text-gray-600 dark:text-gray-300">{t('Tell me what you need. You get a written scope and a quote before any work starts.')}</p>
                    <Link href={h('/#Contact')} className="btn mt-2 text-lg">
                        {t('Tell me your idea')}
                    </Link>
                </section>

                <nav aria-label={t('Other services')} className="mt-28">
                    <h2 className="text-2xl font-semibold sm:text-3xl">{t('Other services')}</h2>
                    <ul className="mt-6 flex flex-col divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
                        {services[lang]
                            .filter((o) => o.slug !== s.slug)
                            .map((o) => (
                                <li key={o.slug}>
                                    <Link href={h(`/services/${o.slug}`)} className="group flex items-center justify-between gap-4 py-4 text-lg font-semibold">
                                        <span className="border-b-[3px] pb-0.5" style={{ borderColor: o.accent }}>
                                            {o.title}
                                        </span>
                                        <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gray-900 dark:group-hover:text-white" aria-hidden />
                                    </Link>
                                </li>
                            ))}
                    </ul>
                </nav>
            </main>
            <Footer lang={lang} />
        </>
    );
};

