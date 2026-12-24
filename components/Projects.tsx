'use client';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { StackLine } from './TechLogo';
import { Credit } from './Company';
import Image from 'next/image';
import { useRef } from 'react';
import Link from 'next/link';
import { hasCaseStudy, slug } from '@/lib/slug';
import petTrackerGallery from '@/utils/projectsGallery/petTrackerGallery';
import type { Project } from '@/lib/db';
import ProjectGallery from './ProjectGallery';
import { hand } from './hand';
import { useT } from './LangProvider';
import { usePlays, v, wiggle } from './Services';
import { isWebReady } from '@/lib/utils';

// shortcut: galleries are static imports keyed by project name; move them to the DB if more projects need one.
const galleries: Record<string, typeof petTrackerGallery> = { 'PetTracker Pro': petTrackerGallery };

type Featured = Project;
type More = Project;

const ease = [0.16, 1, 0.3, 1] as const;

const Heading = ({ children }: { children: React.ReactNode }) => (
    <h2 className="text-4xl sm:text-5xl font-semibold text-center [text-wrap:balance]">
        <span className="border-b-4 border-primary-main">{children}</span>
    </h2>
);

const FeaturedRow = ({ p, flip }: { p: Featured; flip: boolean }) => {
    const { t, h } = useT();
    const ref = useRef(null);
    // Each project plays its entrance the first time it is on screen; coming back only wiggles the badge.
    const { initial, animate } = usePlays(ref, 0.3);
    const side = flip ? 1 : -1;
    return (
        <motion.li
            ref={ref}
            initial={initial}
            animate={animate}
            style={{ '--accent': p.accent, '--ink': p.accent_ink, '--ink-d': p.accent_ink_dark } as React.CSSProperties}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12 [--accent-soft:color-mix(in_srgb,var(--accent)_16%,transparent)] [--accent-ink:var(--ink)] dark:[--accent-ink:var(--ink-d)]"
        >
            <motion.a
                href={p.href ?? undefined}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t('Open')} ${p.label} ${t('in a new tab')}`}
                variants={v({ opacity: 0, y: 50, x: side * 40, rotate: side * 2 }, { opacity: 1, y: 0, x: 0, rotate: 0 }, { type: 'spring', stiffness: 140, damping: 18 })}
                className={`group relative block lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}
            >
                <div className="overflow-hidden rounded-2xl border-2 border-[var(--accent)] bg-white shadow-2xl shadow-gray-900/10 transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1.5 dark:bg-gray-900 dark:shadow-black/40">
                    <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-2.5 dark:border-gray-700">
                        <div className="flex gap-1.5">
                            {[0, 1, 2].map((i) => (
                                <span key={i} className="h-2.5 w-2.5 rounded-full bg-gray-300 dark:bg-gray-600" />
                            ))}
                        </div>
                        <span className="truncate rounded-full bg-gray-100 px-3 py-0.5 text-xs text-gray-500 dark:bg-gray-800 dark:text-gray-400">{p.label}</span>
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-gray-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                    </div>
                    <Image src={p.image} unoptimized={isWebReady(p.image)} alt={`${p.name} ${t('homepage')}`} width={1600} height={1000} sizes="(min-width: 1024px) 680px, 92vw" className="h-auto w-full" />
                </div>
                {/* badge pinned to the screenshot's bottom edge, half on, half off */}
                <motion.span
                    aria-hidden
                    variants={v({ opacity: 0, scale: 0.4, rotate: -16 }, { opacity: 1, scale: 1, rotate: -3 }, { type: 'spring', stiffness: 320, damping: 14, delay: 0.55 }, wiggle(0.3, -3))}
                    className={`${hand.className} pointer-events-none absolute -bottom-5 right-5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xl leading-none text-white shadow-lg shadow-black/25 sm:px-5 sm:text-2xl`}
                >
                    {p.note}
                </motion.span>
            </motion.a>

            <div className={`lg:col-span-5 ${flip ? 'lg:col-start-1' : 'lg:col-start-8'}`}>
                <motion.p variants={v({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, { duration: 0.5, ease, delay: 0.15 })} className="text-sm font-semibold text-[var(--accent-ink)]">
                    {p.kind} · {p.year}
                </motion.p>
                <motion.h3 variants={v({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, { duration: 0.5, ease, delay: 0.22 })} className="mt-2 text-3xl font-bold sm:text-4xl">
                    {p.name}
                </motion.h3>
                <dl className="mt-6 flex flex-col gap-5">
                    {[
                        [t('the need'), p.need],
                        [t('what I built'), p.built]
                    ].map(([label, text], i) => (
                        <motion.div key={label} variants={v({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, { duration: 0.5, ease, delay: 0.32 + i * 0.1 })}>
                            <dt className={`${hand.className} text-3xl leading-none sm:text-4xl text-[var(--accent-ink)]`}>{label}</dt>
                            <dd className="mt-1.5 leading-relaxed text-gray-600 dark:text-gray-300">{text}</dd>
                        </motion.div>
                    ))}
                </dl>
                <motion.div variants={v({ opacity: 0 }, { opacity: 1 }, { duration: 0.5, delay: 0.55 })}>
                    <div className="mt-6">
                        <StackLine stack={p.stack} dot="text-[var(--accent)]" />
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <a
                            href={p.href ?? undefined}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 border-b-2 border-[var(--accent)] pb-0.5 font-semibold transition-colors hover:text-[var(--accent-ink)]"
                        >
                            {t('Visit')} {p.label}
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                        {hasCaseStudy(p) && (
                            <Link href={h(`/projects/${slug(p.name)}`)} className="font-semibold text-gray-600 underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent-ink)] dark:text-gray-300">
                                {t('Read the case study')}
                            </Link>
                        )}
                        {p.credit && (
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                <Credit text={p.credit} />
                            </span>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.li>
    );
};

const MoreCard = ({ w, i }: { w: More; i: number }) => {
    const { t } = useT();
    const ref = useRef(null);
    const inView = useInView(ref, { amount: 0.4, once: true });
    const reduce = useReducedMotion();
    const frame = (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg shadow-gray-900/5 transition duration-300 ease-out group-hover:border-primary-main motion-safe:group-hover:-translate-y-1 group-hover:shadow-xl dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30 dark:group-hover:border-primary-main">
            <div className="flex items-center gap-2 border-b border-gray-200 px-3 py-2 dark:border-gray-700">
                <div className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                        <span key={d} className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-600" />
                    ))}
                </div>
                <span className="truncate rounded-full bg-gray-100 px-2.5 py-0.5 text-[10px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">{w.label}</span>
                {w.href && (
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-gray-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-main" />
                )}
            </div>
            <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                    src={w.image}
                    unoptimized={isWebReady(w.image)}
                    alt={`${w.name} ${t('screenshot')}`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw"
                    className="h-full w-full object-contain object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                />
            </div>
        </div>
    );
    const text = (
        <div className="mt-4 flex items-start justify-between gap-3 px-1">
            <div>
                <p className="font-semibold">{w.name}</p>
                <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">{w.kind}</p>
                {w.credit && (
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        <Credit text={w.credit} size="h-4 w-4 text-[8px]" />
                    </p>
                )}
            </div>
            <span className="shrink-0 text-sm tabular-nums text-gray-500 dark:text-gray-400">{w.year}</span>
        </div>
    );
    return (
        <motion.li
            ref={ref}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={inView ? { duration: 0.6, ease, delay: (i < 3 ? i : i - 3) * 0.08 } : { duration: 0.15 }}
            className={i < 3 ? 'lg:col-span-4' : 'lg:col-span-3'}
        >
            {w.href ? (
                <a href={w.href} target="_blank" rel="noreferrer" className="group block">
                    {frame}
                    {text}
                </a>
            ) : (
                <div className="group relative">
                    {frame}
                    {galleries[w.name] && (
                        <span className="absolute right-2 top-1.5 text-white [&_button]:p-1.5 [&_svg]:!text-base">
                            <ProjectGallery title={w.name} images={galleries[w.name]} isMobile />
                        </span>
                    )}
                    {text}
                </div>
            )}
        </motion.li>
    );
};

const Projects = ({ projects }: { projects: Project[] }) => {
    const { t } = useT();
    const featured = projects.filter((p) => p.section === 'featured');
    const moreWork = projects.filter((p) => p.section === 'more');
    return (
    <section id="Projects" className="w-11/12 max-w-6xl mx-auto pt-24 pb-10">
        <Heading>{t("Work I've shipped")}</Heading>
        <p className="mt-6 text-lg text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            {t('A few projects that are live right now: what the client needed, and what I built for them.')}
        </p>

        <ul className="mt-16 flex flex-col gap-24 lg:gap-32">
            {featured.map((p, i) => (
                <FeaturedRow key={p.id} p={p} flip={i % 2 === 1} />
            ))}
        </ul>

        <div className="mt-32">
            <h3 className="text-2xl font-semibold sm:text-3xl">
                {t('More work')} <span className={`${hand.className} ml-2 text-2xl font-normal text-primary-main`}>{t('built with the same care')}</span>
            </h3>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
                {moreWork.map((w, i) => (
                    <MoreCard key={w.id} w={w} i={i} />
                ))}
            </ul>
        </div>
    </section>
    );
};

export default Projects;
