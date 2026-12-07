'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { Bot, Braces, Briefcase, Database, MonitorSmartphone, Server, Workflow, type LucideIcon } from 'lucide-react';
import type { TechView } from '@/lib/marks';
import { hand } from './hand';
import { Company } from './Company';
import { useT } from './LangProvider';

// Group icon by title; a renamed or new group falls back to Braces.
const groupIcons: Record<string, LucideIcon> = { interface: MonitorSmartphone, backend: Server, data: Database, 'ci/cd & cloud': Workflow, languages: Braces, ai: Bot };

type Tech = TechView;

const Mark = ({ t, className }: { t: Tech; className: string }) => <span className={`block ${className}`}>{t.mark}</span>;

const GroupIcon = ({ title }: { title: string }) => {
    const Icon = groupIcons[title] ?? Braces;
    return <Icon aria-hidden className="h-7 w-7" strokeWidth={1.75} />;
};

const ease = [0.16, 1, 0.3, 1] as const;

// Tooltip sits above the tile. Edge columns anchor to their side so it never leaves the screen: 3 columns on phones, 4 from sm.
const tipSide3 = ['left-0', 'left-1/2 -translate-x-1/2', 'right-0'];
const tipSide4 = ['sm:left-0 sm:right-auto sm:translate-x-0', 'sm:left-1/2 sm:right-auto sm:-translate-x-1/2', 'sm:left-auto sm:right-0 sm:translate-x-0'];
const edge = (i: number, cols: number) => (i % cols === 0 ? 0 : i % cols === cols - 1 ? 2 : 1);
const show = 'opacity-0 transition duration-200 ease-out motion-safe:translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0';

const Tip = ({ t, idx, id, c }: { t: Tech; idx: number; id: string; c: string }) => {
    const { t: tr, lang } = useT();
    const n = t.projects.length;
    return (
        <>
            <span
                role="tooltip"
                id={id}
                style={{ borderColor: c }}
                className={`pointer-events-none absolute bottom-full z-30 mb-3 w-64 rounded-xl border-2 bg-white p-4 text-left text-gray-900 shadow-xl shadow-gray-900/15 dark:bg-gray-900 dark:text-white dark:shadow-black/50 ${show} ${tipSide3[edge(idx, 3)]} ${tipSide4[edge(idx, 4)]}`}
            >
                <span className="flex items-center gap-2 border-b border-gray-200 pb-2.5 dark:border-gray-700">
                    <Mark t={t} className="h-5 w-5 shrink-0" />
                    <span className="font-bold">{t.name}</span>
                </span>
                {n > 0 ? (
                    <>
                        <span className="mt-2.5 flex items-baseline gap-2">
                            <span className={`${hand.className} text-4xl leading-none text-primary-main`}>{n}</span>
                            <span className="text-sm font-semibold">{lang === 'fr' ? `projet${n > 1 ? 's' : ''} livré${n > 1 ? 's' : ''}` : `shipped project${n > 1 ? 's' : ''}`}</span>
                        </span>
                        <span className="mt-2 flex flex-wrap gap-1.5">
                            {t.projects.map((p) => (
                                <span key={p} className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                                    {p}
                                </span>
                            ))}
                        </span>
                    </>
                ) : (
                    !t.roles.length && <span className={`${hand.className} mt-2 block text-2xl leading-none text-primary-main`}>{tr('part of my everyday toolkit')}</span>
                )}
                {t.roles.length > 0 && (
                    <span className="mt-3 flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                        <Briefcase aria-hidden className="mt-px h-3.5 w-3.5 shrink-0" />
                        <span>
                            {tr('Used at')}{' '}
                            {t.roles.map((r, i) => (
                                <span key={r}>
                                    {i > 0 && ', '}
                                    <Company name={r} size="h-3.5 w-3.5 text-[7px]" />
                                </span>
                            ))}
                        </span>
                    </span>
                )}
            </span>
            {/* pointer, always centred on the tile */}
            <span
                aria-hidden
                style={{ borderColor: c }}
                className={`pointer-events-none absolute bottom-full left-1/2 z-40 mb-[7px] h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 bg-white dark:bg-gray-900 ${show}`}
            />
        </>
    );
};

const Techs = ({ groups }: { groups: { title: string; label?: string; techs: Tech[] }[] }) => {
    const { t } = useT();
    const reduce = useReducedMotion();
    let n = 0; // running tile index, for the stagger and tooltip ids

    return (
        <section id="Skills" className="w-11/12 max-w-6xl mx-auto pt-24 pb-10">
            <h2 className="text-4xl sm:text-5xl font-semibold text-center [text-wrap:balance]">
                <span className="border-b-4 border-primary-main">{t('Tech stack')}</span>
            </h2>
            <p className="mt-6 text-lg text-center text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
                {t("The tools I ship with. Hover one to see where it's running.")}
            </p>

            <div className="mt-16 grid gap-x-8 gap-y-10 lg:grid-cols-2">
                {groups.map((g) => (
                    // fieldset + legend: the title cuts the outline natively, with no background patch over the particles
                    <fieldset key={g.title} className="min-w-0 rounded-2xl border-2 border-primary-main/30 bg-white px-3 pb-3 shadow-xl shadow-gray-900/5 sm:px-5 dark:bg-[#182030] dark:shadow-black/30">
                        {/* the ::before is a tab: card colour and outline over the half of the title that sits above the border */}
                        <legend className="relative isolate -ml-1 px-3 pt-1.5 before:absolute before:inset-x-0 before:top-0 before:bottom-[calc(50%-1px)] before:-z-10 before:rounded-t-xl before:border-2 before:border-b-0 before:border-primary-main/30 before:bg-white dark:before:bg-[#182030]">
                            <h3 className="flex items-center gap-2.5 text-primary-main">
                                <GroupIcon title={g.title} />
                                <span className={`${hand.className} text-3xl leading-none`}>{g.label ?? g.title}</span>
                            </h3>
                        </legend>
                        <ul className="mt-2 grid grid-cols-3 gap-x-3 gap-y-1 sm:grid-cols-4">
                            {g.techs.map((t, idx) => {
                                const c = t.c;
                                const i = n++;
                                return (
                                    <motion.li
                                        key={t.id}
                                        initial={reduce ? false : { opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.5 }}
                                        transition={{ duration: 0.5, ease, delay: Math.min(idx * 0.04, 0.4) }}
                                        className="group relative hover:z-20 focus-within:z-20"
                                    >
                                        <button
                                            type="button"
                                            aria-describedby={`tip-${i}`}
                                            className="flex w-full flex-col items-center justify-center gap-2.5 rounded-lg px-1 py-4 focus-visible:outline-2 focus-visible:outline-primary-main"
                                        >
                                            <Mark t={t} className="h-9 w-9 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-110" />
                                            <span className="text-center text-sm font-semibold leading-tight">{t.name}</span>
                                        </button>
                                        <Tip t={t} idx={idx} id={`tip-${i}`} c={c} />
                                    </motion.li>
                                );
                            })}
                        </ul>
                    </fieldset>
                ))}
            </div>
        </section>
    );
};

export default Techs;
