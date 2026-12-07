import 'server-only';
import * as si from 'simple-icons';
import { icons as lucide } from 'lucide-react';
import type { Skill } from './db';

// Rendered on the server, so the full simple-icons and lucide sets never reach the browser.
const bySlug = new Map<string, si.SimpleIcon>(Object.values(si).filter((v): v is si.SimpleIcon => typeof v === 'object' && v !== null && 'slug' in v).map((i) => [i.slug, i]));

// Near-black brand marks (Next.js, Vercel...) would vanish in dark mode, so they keep the text colour.
const brand = (hex: string) => {
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return r * 0.299 + g * 0.587 + b * 0.114 < 70 ? 'currentColor' : `#${hex}`;
};

/** Colour and icon element for a skill. `icon` is a simple-icons slug ("react") or "lucide:IconName". */
export const skillMark = (s: Pick<Skill, 'icon' | 'hex'>) => {
    if (s.icon.startsWith('lucide:')) {
        const Icon = lucide[s.icon.slice(7) as keyof typeof lucide] ?? lucide.Code;
        const c = brand((s.hex ?? '#000000').replace('#', ''));
        return { c, mark: <Icon aria-hidden className="h-full w-full" color={c} strokeWidth={1.75} /> };
    }
    const i = bySlug.get(s.icon);
    const c = brand(i?.hex ?? (s.hex ?? '#000000').replace('#', ''));
    const mark = i ? (
        <svg aria-hidden viewBox="0 0 24 24" className="h-full w-full" fill={c}>
            <path d={i.path} />
        </svg>
    ) : (
        <lucide.Code aria-hidden className="h-full w-full" color={c} strokeWidth={1.75} />
    );
    return { c, mark };
};

export type TechView = { id: number; name: string; c: string; mark: React.ReactNode; projects: string[]; roles: string[] };

/** Skills grouped in display order (a group sits where its first skill sits). */
export const skillGroups = (skills: Skill[]) => {
    const groups = new Map<string, TechView[]>();
    for (const s of skills) {
        const { c, mark } = skillMark(s);
        if (!groups.has(s.group_name)) groups.set(s.group_name, []);
        groups.get(s.group_name)!.push({ id: s.id, name: s.name, c, mark, projects: s.projects, roles: s.roles });
    }
    return Array.from(groups).map(([title, techs]) => ({ title, techs }));
};
