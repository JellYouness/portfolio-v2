import 'server-only';
import { neon } from '@neondatabase/serverless';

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

export const getResume = async () => {
    const [row] = await sql`select data from content where key = 'resume'`;
    return row.data as ResumeData;
};
