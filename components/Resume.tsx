'use client';
import Image from 'next/image';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import type { Project, ResumeData } from '@/lib/db';
import { hand } from './hand';
import { StackLine } from './TechLogo';
import { Company, Credit, Masked } from './Company';
import { useT } from './LangProvider';
import { isWebReady } from '@/lib/utils';

const contact = {
    email: 'younessjellouli12@gmail.com',
    phone: '+212 627 594 239',
    tel: 'tel:+212627594239',
    linkedin: 'https://www.linkedin.com/in/youness-jellouli/',
    github: 'https://github.com/JellYouness',
    cv: '/Youness-Jellouli.pdf'
};

const Heading = ({ children, note }: { children: React.ReactNode; note?: string }) => (
    <h2 className="text-4xl sm:text-5xl font-semibold [text-wrap:balance]">
        <span className="border-b-4 border-primary-main">{children}</span>
        {note && <span className={`${hand.className} ml-3 text-2xl font-normal text-primary-main sm:text-3xl`}>{note}</span>}
    </h2>
);

const card = 'rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900';

const Resume = ({ data, projectList }: { data: ResumeData; projectList: Project[] }) => {
    const { t } = useT();
    const { resume, experience: resumeExperience, skills: resumeSkills, education, highlights } = data;
    const projects = projectList.map((p) => ({ ...p, text: p.section === 'featured' ? p.built : '', stack: p.section === 'featured' ? p.stack : [] }));
    return (
    <main className="mx-auto w-11/12 max-w-6xl">
        {/* Header */}
        <section id="Top" className="grid gap-12 pt-36 pb-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
                <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-7xl">Youness Jellouli</h1>
                <p className="mt-5 max-w-xl text-2xl font-semibold leading-snug [text-wrap:balance] sm:text-3xl">
                    {t('Tech Lead and')} <span className="border-b-4 border-primary-main">{t('full-stack developer')}</span>. {t('I take web products from spec to production.')}
                </p>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300"><Masked text={resume.summary} /></p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <a href={contact.cv} target="_blank" rel="noopener" className="btn inline-flex items-center gap-2 text-lg">
                        <Download className="h-5 w-5" aria-hidden /> {t('Download CV')}
                    </a>
                    <a href={contact.linkedin} target="_blank" rel="noopener" className="btn-bordered inline-flex items-center gap-2 text-lg">
                        <Linkedin className="h-5 w-5" aria-hidden /> LinkedIn
                    </a>
                    <a href={contact.github} target="_blank" rel="noopener" className="btn-bordered inline-flex items-center gap-2 text-lg">
                        <Github className="h-5 w-5" aria-hidden /> GitHub
                    </a>
                </div>
                <p className="mt-6 text-gray-600 dark:text-gray-300">
                    <a href={`mailto:${contact.email}`} className="font-semibold text-gray-900 underline decoration-primary-main decoration-2 underline-offset-4 dark:text-white">
                        {contact.email}
                    </a>{' '}
                    · {contact.phone}
                </p>
            </div>

            <div className="flex flex-col items-center gap-8 lg:col-span-5">
                <div className="relative">
                    <Image
                        src="/jellyouness.png"
                        width={224}
                        height={224}
                        priority
                        className="h-56 w-56 rounded-full border-4 border-gray-900 bg-primary-main dark:border-white"
                        alt={t('Portrait of Youness Jellouli')}
                    />
                    <span aria-hidden className={`${hand.className} absolute top-6 -left-24 hidden -rotate-6 sm:block text-2xl text-gray-600 dark:text-gray-300`}>
                        {t("hi, that's me")}
                    </span>
                </div>
                <dl className={`${card} w-full divide-y divide-gray-200 px-6 dark:divide-gray-700`}>
                    {resume.glance.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                            <dt className="font-semibold text-primary-main">{k}</dt>
                            <dd className="text-gray-700 dark:text-gray-200"><Masked text={v} /></dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>

        {/* Experience: a timeline, newest first */}
        <section id="Experience" className="scroll-mt-28 pt-12 pb-10">
            <Heading note={t('newest first')}>{t('Experience')}</Heading>
            <ol className="relative mt-14 border-l-2 border-gray-200 dark:border-gray-700">
                {resumeExperience.map((x) => (
                    <li key={x.org + x.period} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
                        <span
                            aria-hidden
                            className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-2 border-primary-main ${x.current ? 'bg-primary-main' : 'bg-background dark:bg-gray-900'}`}
                        />
                        <div>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-semibold text-gray-500 dark:text-gray-400">
                                <span className="tabular-nums">{x.period}</span>
                                <span>·</span>
                                <span>{x.place}</span>
                                {x.current && <span className="rounded-full bg-primary-main px-2.5 py-0.5 text-xs text-white">{t('Current role')}</span>}
                            </div>
                            <h3 className="mt-2 text-2xl font-bold">
                                {x.role} <span className="text-primary-main">
                                    @ <Company name={x.org} size="h-7 w-7 text-xs" />
                                </span>
                            </h3>
                            <ul className="mt-4 flex max-w-3xl flex-col gap-2 leading-relaxed text-gray-600 dark:text-gray-300">
                                {x.points.map((p) => (
                                    <li key={p} className="grid grid-cols-[1rem_1fr] gap-2">
                                        <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 rounded-full bg-primary-main" />
                                        <Masked text={p} />
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-5">
                                <StackLine stack={x.stack} />
                            </div>
                        </div>
                    </li>
                ))}
            </ol>
        </section>

        {/* Projects */}
        <section id="Projects" className="scroll-mt-28 pt-24 pb-10">
            <Heading note={t('live, click through')}>{t('Shipped projects')}</Heading>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => {
                    const body = (
                        <>
                            <div className="relative aspect-video overflow-hidden rounded-t-2xl border-b border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-800">
                                <Image
                                    src={p.image}
                                    unoptimized={isWebReady(p.image)}
                                    alt={`${p.name} ${t('screenshot')}`}
                                    fill
                                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                                />
                            </div>
                            <div className="flex flex-1 flex-col p-5">
                                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                                    {p.kind} · {p.year}
                                </p>
                                <h3 className="mt-1 text-xl font-bold group-hover:text-primary-main">{p.name}</h3>
                                {p.credit && (
                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        <Credit text={p.credit} size="h-4 w-4 text-[8px]" />
                                    </p>
                                )}
                                {p.text && <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300"><Masked text={p.text} /></p>}
                                {p.stack.length > 0 && (
                                    <div className="mt-3">
                                        <StackLine stack={p.stack} />
                                    </div>
                                )}
                                <p className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-primary-main">
                                    {p.label}
                                    {p.href && <ArrowUpRight className="h-4 w-4" aria-hidden />}
                                </p>
                            </div>
                        </>
                    );
                    const cls = `${card} group flex h-full flex-col transition duration-300 hover:border-primary-main motion-safe:hover:-translate-y-1 dark:hover:border-primary-main`;
                    return (
                        <li key={p.id}>
                            {p.href ? (
                                <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
                                    {body}
                                </a>
                            ) : (
                                <div className={cls}>{body}</div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </section>

        {/* Skills */}
        <section id="Skills" className="scroll-mt-28 pt-24 pb-10">
            <Heading>{t('Skills')}</Heading>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {resumeSkills.map((g) => (
                    <div key={g.group} className={`${card} p-6`}>
                        <h3 className="text-xl font-bold">{g.group}</h3>
                        <div className="mt-4">
                            <StackLine stack={g.items} />
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Education + highlights */}
        <section id="Education" className="scroll-mt-28 grid gap-14 pt-24 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
                <Heading>{t('Education')}</Heading>
                <ol className="mt-10 divide-y divide-gray-200 dark:divide-gray-700">
                    {education.map((e) => (
                        <li key={e.degree} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                            <p className="font-semibold tabular-nums text-primary-main">{e.period}</p>
                            <div>
                                <h3 className="text-lg font-bold">{e.degree}</h3>
                                <p className="text-gray-600 dark:text-gray-300">{e.school}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
            <div className="lg:col-span-5">
                <Heading>{t('Highlights')}</Heading>
                <ul className="mt-10 divide-y divide-gray-200 dark:divide-gray-700">
                    {highlights.map((h) => (
                        <li key={h.title} className="py-5">
                            <h3 className="text-lg font-bold"><Masked text={h.title} /></h3>
                            <p className="mt-1 leading-relaxed text-gray-600 dark:text-gray-300"><Masked text={h.body} /></p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>

        {/* Contact */}
        <section id="Contact" className="scroll-mt-28 py-24">
            <div className="rounded-3xl bg-gray-900 p-8 text-white ring-1 ring-gray-700 sm:p-12">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                        <h2 className="text-4xl font-semibold [text-wrap:balance] sm:text-5xl">{t('Hiring for a full-stack or lead role?')}</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            {t('Send me the role and a little about the team. English, French or Arabic all work.')}
                        </p>
                        <a href={contact.cv} target="_blank" rel="noopener" className="btn mt-8 inline-flex items-center gap-2 text-lg">
                            <Download className="h-5 w-5" aria-hidden /> {t('Download CV (PDF)')}
                        </a>
                    </div>
                    <ul className="flex flex-col gap-3 lg:col-span-6">
                        {[
                            { href: `mailto:${contact.email}`, Icon: Mail, label: 'Email', value: contact.email },
                            { href: contact.linkedin, Icon: Linkedin, label: 'LinkedIn', value: 'youness-jellouli' },
                            { href: contact.tel, Icon: Phone, label: t('Phone and WhatsApp'), value: contact.phone },
                            { href: contact.github, Icon: Github, label: 'GitHub', value: 'JellYouness' }
                        ].map(({ href, Icon, label, value }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                                    className="group flex items-center gap-4 rounded-2xl border border-white/15 p-4 transition hover:border-primary-main"
                                >
                                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-main text-white">
                                        <Icon className="h-5 w-5" aria-hidden />
                                    </span>
                                    <span className="flex flex-col">
                                        <span className="text-sm text-gray-400">{label}</span>
                                        <span className="break-all font-semibold group-hover:text-primary-light">{value}</span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    </main>
    );
};

export default Resume;
