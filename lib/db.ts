import 'server-only';
import { neon } from '@neondatabase/serverless';
import { hasCaseStudy } from './slug';
import { credit, type Lang } from './i18n';

export const sql = neon(process.env.DATABASE_URL!);

export type Project = {
    id: number;
    section: 'featured' | 'more';
    position: number;
    visible: boolean;
    name: string;
    kind: string;
    year: string;
    image: string;
    need: string;
    built: string;
    stack: string[];
    href: string | null;
    label: string;
    note: string;
    credit: string | null;
    accent: string;
    accent_ink: string;
    accent_ink_dark: string;
    // French text for /fr; empty falls back to English.
    kind_fr: string;
    need_fr: string;
    built_fr: string;
    note_fr: string;
};

export type Skill = {
    id: number;
    group_name: string;
    position: number;
    visible: boolean;
    name: string;
    icon: string;
    hex: string | null;
    projects: string[];
    roles: string[];
};

export type ResumeData = {
    resume: { headline: string; summary: string; glance: [string, string][] };
    experience: { role: string; org: string; place: string; period: string; current?: boolean; points: string[]; stack: string[] }[];
    skills: { group: string; items: string[] }[];
    education: { degree: string; school: string; period: string }[];
    highlights: { title: string; body: string }[];
};

export const getProjects = async (all = false) => {
    const rows = (await sql`select * from projects order by section, position, id`) as Project[];
    return all ? rows : rows.filter((p) => p.visible);
};

export const getSkills = async (all = false) => {
    const rows = (await sql`select * from skills order by position, id`) as Skill[];
    return all ? rows : rows.filter((s) => s.visible);
};

// French resume lives under 'resume_fr'; until it exists /fr/resume shows the English one.
export const getResume = async (lang: Lang = 'en') => {
    const rows = await sql`select key, data from content where key in ('resume', 'resume_fr')`;
    const pick = (k: string) => rows.find((r) => r.key === k)?.data as ResumeData | undefined;
    return (lang === 'fr' && pick('resume_fr')) || pick('resume')!;
};

/** The project as shown in `lang`: French fields when filled in, English otherwise. */
export const localizeProject = (p: Project, lang: Lang): Project =>
    lang === 'en'
        ? p
        : { ...p, kind: p.kind_fr || p.kind, need: p.need_fr || p.need, built: p.built_fr || p.built, note: p.note_fr || p.note, credit: p.credit && credit(lang, p.credit) };

export const getCaseStudies = async () => (await getProjects()).filter(hasCaseStudy);
