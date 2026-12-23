import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUp, ExternalLink, EyeOff, LogOut, Trash2 } from 'lucide-react';
import { getProjects, getResume, getSkills, type Project, type Skill } from '@/lib/db';
import { skillMark } from '@/lib/marks';
import { deleteProject, deleteSkill, logout, moveProject, moveSkill, saveProject, saveResume, saveSkill } from './actions';
import { ActionForm, RowAction } from './ui';
import { field, hint, label } from './styles';
import { isWebReady } from '@/lib/utils';

export const metadata: Metadata = { title: 'Portfolio admin', robots: { index: false } };
export const dynamic = 'force-dynamic';

const tabs = [
    ['projects', 'Projects'],
    ['skills', 'Skills'],
    ['resume', 'Resume']
] as const;

const row = 'flex items-start gap-1 rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900';
const summary = 'flex cursor-pointer list-none items-center gap-3 rounded-xl px-3 py-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-main [&::-webkit-details-marker]:hidden';
const addBox = 'rounded-xl border border-dashed border-gray-300 dark:border-gray-700';
const addSummary = 'cursor-pointer list-none px-4 py-3 text-sm font-semibold text-primary-main [&::-webkit-details-marker]:hidden';

const Hidden = () => (
    <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
        <EyeOff aria-hidden className="h-3 w-3" /> Hidden
    </span>
);

const Text = ({ name, title, value, note, area, placeholder }: { name: string; title: string; value?: string | null; note?: string; area?: number; placeholder?: string }) => (
    <label className={label}>
        <span>
            {title} {note && <span className={hint}>· {note}</span>}
        </span>
        {area ? (
            <textarea name={name} defaultValue={value ?? ''} rows={area} placeholder={placeholder} className={field} />
        ) : (
            <input name={name} defaultValue={value ?? ''} placeholder={placeholder} className={field} />
        )}
    </label>
);

const Visible = ({ on }: { on: boolean }) => (
    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
        <input type="checkbox" name="visible" defaultChecked={on} className="h-4 w-4 accent-primary-main" />
        Show on the site
    </label>
);

const Move = ({ action, id }: { action: (f: FormData) => Promise<void>; id: number }) => (
    <div className="flex shrink-0 flex-col pl-1">
        <RowAction action={action} id={id} dir={-1} label="Move up">
            <ArrowUp aria-hidden className="h-4 w-4" />
        </RowAction>
        <RowAction action={action} id={id} dir={1} label="Move down">
            <ArrowDown aria-hidden className="h-4 w-4" />
        </RowAction>
    </div>
);

/* Projects */

const blank: Omit<Project, 'id'> = {
    section: 'more', position: 0, visible: true, name: '', kind: '', year: String(new Date().getFullYear()), image: '', need: '', built: '', stack: [],
    href: '', label: '', note: '', credit: '', accent: '#0284c7', accent_ink: '#0369a1', accent_ink_dark: '#38bdf8',
    kind_fr: '', need_fr: '', built_fr: '', note_fr: ''
};

const ProjectForm = ({ p, id }: { p: Omit<Project, 'id'>; id?: number }) => (
    <ActionForm action={saveProject} submit={id ? 'Save project' : 'Add project'} reset={!id} className="border-t border-gray-200 p-4 dark:border-gray-800">
        {id && <input type="hidden" name="id" value={id} />}
        <div className="grid gap-4 sm:grid-cols-2">
            <Text name="name" title="Name" value={p.name} />
            <Text name="kind" title="Kind" value={p.kind} placeholder="Club website + admin CMS" />
            <label className={label}>
                Section
                <select name="section" defaultValue={p.section} className={field}>
                    <option value="featured">Featured (big rows)</option>
                    <option value="more">More work (cards)</option>
                </select>
            </label>
            <Text name="year" title="Year" value={p.year} />
            <Text name="href" title="Link" value={p.href} placeholder="https://…" note="leave empty for no link" />
            <Text name="label" title="Link label" value={p.label} placeholder="avsm.ma" />
            <div className="flex flex-col gap-2 sm:col-span-2">
                <Text name="image" title="Screenshot" value={p.image} note="a path like /images/projects/avsm.png, or upload below" />
                <input
                    type="file"
                    name="imageFile"
                    accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
                    className="text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-gray-800 hover:file:bg-gray-200 dark:text-gray-400 dark:file:bg-gray-800 dark:file:text-gray-200"
                />
            </div>
            <div className="sm:col-span-2">
                <Text name="stack" title="Stack" value={p.stack.join(', ')} note="comma separated, e.g. Next.js, TypeScript" />
            </div>
        </div>
        <fieldset className="mt-6 grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                Featured only <span className={hint}>· ignored in More work</span>
            </legend>
            <Text name="need" title="The need" value={p.need} area={3} />
            <Text name="built" title="What I built" value={p.built} area={3} />
            <Text name="note" title="Handwritten badge" value={p.note} placeholder="staff update it themselves" />
            <Text name="credit" title="Credit" value={p.credit} placeholder="Built at CyberScale" />
            <div className="flex flex-wrap gap-6 sm:col-span-2">
                {(
                    [
                        ['accent', 'Accent', p.accent],
                        ['accent_ink', 'Text, light mode', p.accent_ink],
                        ['accent_ink_dark', 'Text, dark mode', p.accent_ink_dark]
                    ] as const
                ).map(([n, t, v]) => (
                    <label key={n} className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        <input type="color" name={n} defaultValue={v} className="h-8 w-10 cursor-pointer rounded border border-gray-300 bg-transparent dark:border-gray-700" />
                        {t}
                    </label>
                ))}
            </div>
        </fieldset>
        <fieldset className="mt-6 grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">
                French, for /fr <span className={hint}>· leave empty to show the English text</span>
            </legend>
            <div className="sm:col-span-2">
                <Text name="kind_fr" title="Kind" value={p.kind_fr} placeholder="Site de club + espace d'administration" />
            </div>
            <Text name="need_fr" title="The need" value={p.need_fr} area={3} />
            <Text name="built_fr" title="What I built" value={p.built_fr} area={3} />
            <Text name="note_fr" title="Handwritten badge" value={p.note_fr} placeholder="le staff le met à jour" />
        </fieldset>
        <div className="mt-5">
            <Visible on={p.visible} />
        </div>
    </ActionForm>
);

const ProjectsTab = ({ projects }: { projects: Project[] }) => (
    <div className="flex flex-col gap-10">
        <details className={addBox}>
            <summary className={addSummary}>+ Add a project</summary>
            <ProjectForm p={blank} />
        </details>
        {(
            [
                ['featured', 'Featured', 'Big rows at the top of Projects, with the need, what you built and a badge.'],
                ['more', 'More work', 'Smaller cards under the featured rows.']
            ] as const
        ).map(([section, title, desc]) => {
            const list = projects.filter((p) => p.section === section);
            return (
                <section key={section}>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {title} <span className="font-normal tabular-nums text-gray-500">{list.length}</span>
                    </h2>
                    <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">{desc}</p>
                    {list.length === 0 && <p className="mt-4 text-sm text-gray-500">Nothing here yet. Add a project and pick this section.</p>}
                    <ul className="mt-4 flex flex-col gap-2">
                        {list.map((p) => (
                            <li key={p.id} className={row}>
                                <Move action={moveProject} id={p.id} />
                                <details className="group min-w-0 flex-1">
                                    <summary className={summary}>
                                        <span className="relative h-10 w-16 shrink-0 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800">
                                            {p.image && <Image src={p.image} unoptimized={isWebReady(p.image)} alt="" fill sizes="64px" className="object-cover object-top" />}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate font-semibold text-gray-900 dark:text-white">{p.name}</span>
                                            <span className="block truncate text-sm text-gray-500 dark:text-gray-400">
                                                {p.kind} · {p.year}
                                            </span>
                                        </span>
                                        {!p.visible && <Hidden />}
                                        <span className="text-sm font-medium text-gray-500 group-open:hidden">Edit</span>
                                        <span className="hidden text-sm font-medium text-gray-500 group-open:inline">Close</span>
                                    </summary>
                                    <ProjectForm p={p} id={p.id} />
                                </details>
                                <div className="pr-1 pt-1.5">
                                    <RowAction action={deleteProject} id={p.id} label={`Delete ${p.name}`} confirm={`Delete "${p.name}"? This cannot be undone.`}>
                                        <Trash2 aria-hidden className="h-4 w-4" />
                                    </RowAction>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            );
        })}
    </div>
);

/* Skills */

const SkillForm = ({ s, id, groups }: { s: Omit<Skill, 'id'>; id?: number; groups: string[] }) => (
    <ActionForm action={saveSkill} submit={id ? 'Save skill' : 'Add skill'} reset={!id} className="border-t border-gray-200 p-4 dark:border-gray-800">
        {id && <input type="hidden" name="id" value={id} />}
        <div className="grid gap-4 sm:grid-cols-2">
            <Text name="name" title="Name" value={s.name} />
            <label className={label}>
                <span>
                    Group <span className={hint}>· pick one or type a new one</span>
                </span>
                <input name="group_name" defaultValue={s.group_name} list="skill-groups" className={field} />
            </label>
            <label className={label}>
                <span>
                    Icon{' '}
                    <span className={hint}>
                        ·{' '}
                        <a href="https://simpleicons.org" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                            simple-icons slug
                        </a>{' '}
                        like <code>react</code>, or{' '}
                        <a href="https://lucide.dev/icons" target="_blank" rel="noreferrer" className="underline underline-offset-2">
                            lucide:Name
                        </a>
                    </span>
                </span>
                <input name="icon" defaultValue={s.icon} placeholder="nextdotjs" className={field} />
            </label>
            <Text name="hex" title="Colour" value={s.hex} placeholder="#0EA5E9" note="only used by lucide icons" />
            <Text name="projects" title="Shipped projects" value={s.projects.join(', ')} note="comma separated" />
            <Text name="roles" title="Used at" value={s.roles.join(', ')} note="companies, comma separated" />
        </div>
        <datalist id="skill-groups">
            {groups.map((g) => (
                <option key={g} value={g} />
            ))}
        </datalist>
        <div className="mt-5">
            <Visible on={s.visible} />
        </div>
    </ActionForm>
);

const SkillsTab = ({ skills }: { skills: Skill[] }) => {
    const groups = Array.from(new Set(skills.map((s) => s.group_name)));
    return (
        <div className="flex flex-col gap-10">
            <details className={addBox}>
                <summary className={addSummary}>+ Add a skill</summary>
                <SkillForm s={{ group_name: groups[0] ?? '', position: 0, visible: true, name: '', icon: '', hex: null, projects: [], roles: [] }} groups={groups} />
            </details>
            {groups.map((g) => (
                <section key={g}>
                    <h2 className="text-lg font-semibold capitalize text-gray-900 dark:text-white">
                        {g} <span className="font-normal tabular-nums text-gray-500">{skills.filter((s) => s.group_name === g).length}</span>
                    </h2>
                    <ul className="mt-4 grid gap-2 lg:grid-cols-2">
                        {skills
                            .filter((s) => s.group_name === g)
                            .map((s) => {
                                const { mark } = skillMark(s);
                                return (
                                    <li key={s.id} className={row}>
                                        <Move action={moveSkill} id={s.id} />
                                        <details className="group min-w-0 flex-1">
                                            <summary className={summary}>
                                                <span className="block h-6 w-6 shrink-0 text-gray-900 dark:text-white">{mark}</span>
                                                <span className="min-w-0 flex-1">
                                                    <span className="block truncate font-semibold text-gray-900 dark:text-white">{s.name}</span>
                                                    <span className="block truncate text-sm text-gray-500 dark:text-gray-400">
                                                        {s.projects.length ? `${s.projects.length} project${s.projects.length > 1 ? 's' : ''}` : 'No projects'}
                                                        {s.roles.length > 0 && ` · ${s.roles.length} role${s.roles.length > 1 ? 's' : ''}`}
                                                    </span>
                                                </span>
                                                {!s.visible && <Hidden />}
                                                <span className="text-sm font-medium text-gray-500 group-open:hidden">Edit</span>
                                                <span className="hidden text-sm font-medium text-gray-500 group-open:inline">Close</span>
                                            </summary>
                                            <SkillForm s={s} id={s.id} groups={groups} />
                                        </details>
                                        <div className="pr-1 pt-2.5">
                                            <RowAction action={deleteSkill} id={s.id} label={`Delete ${s.name}`} confirm={`Delete "${s.name}"? This cannot be undone.`}>
                                                <Trash2 aria-hidden className="h-4 w-4" />
                                            </RowAction>
                                        </div>
                                    </li>
                                );
                            })}
                    </ul>
                </section>
            ))}
        </div>
    );
};

/* Resume */

const ResumeTab = async () => {
    const [en, fr] = await Promise.all([getResume('en'), getResume('fr')]);
    return (
        <div className="flex flex-col gap-12">
            {(
                [
                    ['en', 'Resume page', '/resume', en],
                    ['fr', 'French resume page', '/fr/resume', fr]
                ] as const
            ).map(([lang, title, path, data]) => (
                <section key={lang}>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
                    <p className="mt-0.5 max-w-2xl text-sm text-gray-600 dark:text-gray-400">
                        Everything on <code>{path}</code>: summary, at-a-glance rows, experience, skills, education and highlights. Edit the JSON and save; it is checked before anything changes.
                    </p>
                    <ActionForm action={saveResume} submit={lang === 'fr' ? 'Save French resume' : 'Save resume'} className="mt-4">
                        <input type="hidden" name="lang" value={lang} />
                        <textarea name="json" defaultValue={JSON.stringify(data, null, 2)} rows={32} spellCheck={false} className={`${field} font-mono text-[13px] leading-relaxed`} />
                    </ActionForm>
                </section>
            ))}
        </div>
    );
};

const page = async (props: { searchParams: Promise<{ tab?: string }> }) => {
    const searchParams = await props.searchParams;
    const tab = tabs.some(([k]) => k === searchParams.tab) ? searchParams.tab! : 'projects';
    const [projects, skills] = await Promise.all([tab === 'projects' ? getProjects(true) : [], tab === 'skills' ? getSkills(true) : []]);
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur dark:border-gray-800 dark:bg-gray-950/95">
                <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
                    <p className="font-semibold">Portfolio admin</p>
                    <nav aria-label="Sections" className="flex gap-1">
                        {tabs.map(([k, t]) => (
                            <Link
                                key={k}
                                href={`/admin?tab=${k}`}
                                aria-current={tab === k ? 'page' : undefined}
                                className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 aria-[current=page]:bg-primary-main aria-[current=page]:text-white dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                            >
                                {t}
                            </Link>
                        ))}
                    </nav>
                    <div className="ml-auto flex items-center gap-1">
                        <a href={tab === 'resume' ? '/resume' : '/'} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                            View site <ExternalLink aria-hidden className="h-3.5 w-3.5" />
                        </a>
                        <form action={logout}>
                            <button type="submit" className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white">
                                <LogOut aria-hidden className="h-3.5 w-3.5" /> Sign out
                            </button>
                        </form>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-8">
                {tab === 'projects' && <ProjectsTab projects={projects as Project[]} />}
                {tab === 'skills' && <SkillsTab skills={skills as Skill[]} />}
                {tab === 'resume' && <ResumeTab />}
            </main>
        </div>
    );
};

export default page;
