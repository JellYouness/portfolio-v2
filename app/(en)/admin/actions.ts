'use server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { timingSafeEqual, createHash } from 'node:crypto';
import sharp from 'sharp';
import { z } from 'zod';
import { sql } from '@/lib/db';
import { adminToken, COOKIE } from '@/lib/auth';

export type Result = { ok: boolean; msg: string } | null;

// Middleware guards the pages; actions are POST endpoints too, so each one checks again.
const requireAdmin = async () => {
    const token = await adminToken();
    if (!token || (await cookies()).get(COOKIE)?.value !== token) throw new Error('Not signed in');
};

const refresh = () => {
    // The layouts hold every page of each language, English and French.
    revalidatePath('/', 'layout');
    revalidatePath('/fr', 'layout');
};

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const list = (f: FormData, k: string) =>
    str(f, k)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
const hex = /^#[0-9a-f]{6}$/i;

export async function login(_: Result, f: FormData): Promise<Result> {
    const pw = process.env.ADMIN_PASSWORD;
    const given = str(f, 'password');
    const h = (s: string) => createHash('sha256').update(s).digest();
    if (!pw || !timingSafeEqual(h(given), h(pw))) return { ok: false, msg: 'Wrong password.' };
    (await cookies()).set(COOKIE, (await adminToken())!, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
    redirect('/admin');
}

export async function logout() {
    (await cookies()).delete(COOKIE);
    redirect('/admin/login');
}

const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif']; // no SVG: it can carry script
const uploadImage = async (file: File) => {
    if (!IMAGE_TYPES.includes(file.type)) throw new Error('Image must be PNG, JPEG, WebP, AVIF or GIF.');
    if (file.size > 4 * 1024 * 1024) throw new Error('Image must be under 4 MB.');
    // Pages serve this file as is, so size it for the web here.
    const webp = await sharp(Buffer.from(await file.arrayBuffer()), { animated: true }).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    const b = webp.toString('hex');
    const [row] = await sql`insert into images (mime, data) values ('image/webp', decode(${b}, 'hex')) returning id`;
    return `/api/img/${row.id}`;
};

// Order lists are short, so a move just renumbers the whole list.
const reordered = (ids: number[], id: number, dir: number) => {
    const i = ids.indexOf(id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= ids.length) return null;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    return ids;
};

/* Projects */

export async function saveProject(_: Result, f: FormData): Promise<Result> {
    await requireAdmin();
    try {
        const id = Number(str(f, 'id')) || null;
        const section = str(f, 'section') === 'featured' ? 'featured' : 'more';
        const name = str(f, 'name');
        const href = str(f, 'href') || null;
        const accents = ['accent', 'accent_ink', 'accent_ink_dark'].map((k) => str(f, k));
        if (!name) return { ok: false, msg: 'Name is required.' };
        if (href && !/^https?:\/\//.test(href)) return { ok: false, msg: 'Link must start with http:// or https://' };
        if (!accents.every((c) => hex.test(c))) return { ok: false, msg: 'Colours must look like #0284c7.' };

        const file = f.get('imageFile');
        let image = str(f, 'image');
        if (file instanceof File && file.size > 0) image = await uploadImage(file);
        if (image && !image.startsWith('/')) return { ok: false, msg: 'Image path must start with / (or upload a file).' };

        const v = {
            section,
            visible: f.get('visible') === 'on',
            name,
            kind: str(f, 'kind'),
            year: str(f, 'year'),
            image,
            need: str(f, 'need'),
            built: str(f, 'built'),
            stack: list(f, 'stack'),
            href,
            label: str(f, 'label'),
            note: str(f, 'note'),
            credit: str(f, 'credit') || null,
            kind_fr: str(f, 'kind_fr'),
            need_fr: str(f, 'need_fr'),
            built_fr: str(f, 'built_fr'),
            note_fr: str(f, 'note_fr')
        };
        if (id) {
            await sql`update projects set section = ${v.section}, visible = ${v.visible}, name = ${v.name}, kind = ${v.kind}, year = ${v.year}, image = ${v.image},
                need = ${v.need}, built = ${v.built}, stack = ${v.stack}, href = ${v.href}, label = ${v.label}, note = ${v.note}, credit = ${v.credit},
                accent = ${accents[0]}, accent_ink = ${accents[1]}, accent_ink_dark = ${accents[2]},
                kind_fr = ${v.kind_fr}, need_fr = ${v.need_fr}, built_fr = ${v.built_fr}, note_fr = ${v.note_fr} where id = ${id}`;
        } else {
            await sql`insert into projects (section, position, visible, name, kind, year, image, need, built, stack, href, label, note, credit, accent, accent_ink, accent_ink_dark, kind_fr, need_fr, built_fr, note_fr)
                values (${v.section}, (select coalesce(max(position), -1) + 1 from projects where section = ${v.section}), ${v.visible}, ${v.name}, ${v.kind}, ${v.year}, ${v.image},
                ${v.need}, ${v.built}, ${v.stack}, ${v.href}, ${v.label}, ${v.note}, ${v.credit}, ${accents[0]}, ${accents[1]}, ${accents[2]}, ${v.kind_fr}, ${v.need_fr}, ${v.built_fr}, ${v.note_fr})`;
        }
        refresh();
        return { ok: true, msg: id ? 'Saved.' : 'Project added.' };
    } catch (e) {
        return { ok: false, msg: e instanceof Error ? e.message : 'Could not save.' };
    }
}

export async function deleteProject(f: FormData) {
    await requireAdmin();
    await sql`delete from projects where id = ${Number(f.get('id'))}`;
    refresh();
}

export async function moveProject(f: FormData) {
    await requireAdmin();
    const id = Number(f.get('id'));
    const rows = await sql`select id from projects where section = (select section from projects where id = ${id}) order by position, id`;
    const ids = reordered(
        rows.map((r) => r.id as number),
        id,
        Number(f.get('dir'))
    );
    if (!ids) return;
    await sql.transaction(ids.map((rid, i) => sql`update projects set position = ${i} where id = ${rid}`));
    refresh();
}

/* Skills */

export async function saveSkill(_: Result, f: FormData): Promise<Result> {
    await requireAdmin();
    const id = Number(str(f, 'id')) || null;
    const name = str(f, 'name');
    const group = str(f, 'group_name');
    const icon = str(f, 'icon');
    const color = str(f, 'hex') || null;
    if (!name || !group) return { ok: false, msg: 'Name and group are required.' };
    if (color && !hex.test(color)) return { ok: false, msg: 'Colour must look like #0284c7.' };
    const visible = f.get('visible') === 'on';
    const projects = list(f, 'projects');
    const roles = list(f, 'roles');
    if (id) {
        await sql`update skills set name = ${name}, group_name = ${group}, icon = ${icon}, hex = ${color}, visible = ${visible}, projects = ${projects}, roles = ${roles} where id = ${id}`;
    } else {
        // Skills display grouped by name, so the global end is also the end of its group.
        await sql`insert into skills (group_name, position, visible, name, icon, hex, projects, roles)
            values (${group}, (select coalesce(max(position), -1) + 1 from skills), ${visible}, ${name}, ${icon}, ${color}, ${projects}, ${roles})`;
    }
    refresh();
    return { ok: true, msg: id ? 'Saved.' : 'Skill added.' };
}

export async function deleteSkill(f: FormData) {
    await requireAdmin();
    await sql`delete from skills where id = ${Number(f.get('id'))}`;
    refresh();
}

export async function moveSkill(f: FormData) {
    await requireAdmin();
    const id = Number(f.get('id'));
    const all = await sql`select id, group_name from skills order by position, id`;
    const group = all.find((r) => r.id === id)?.group_name;
    const inGroup = all.filter((r) => r.group_name === group).map((r) => r.id as number);
    const moved = reordered([...inGroup], id, Number(f.get('dir')));
    if (!moved) return;
    // Keep the group's slots in the global order, swap only who sits in them.
    const slots = all.map((r) => r.id as number);
    let k = 0;
    const ids = slots.map((rid) => (inGroup.includes(rid) ? moved[k++] : rid));
    await sql.transaction(ids.map((rid, i) => sql`update skills set position = ${i} where id = ${rid}`));
    refresh();
}

/* Resume */

const resumeSchema = z.object({
    resume: z.object({ headline: z.string(), summary: z.string(), glance: z.array(z.tuple([z.string(), z.string()])) }),
    experience: z.array(
        z.object({ role: z.string(), org: z.string(), place: z.string(), period: z.string(), current: z.boolean().optional(), points: z.array(z.string()), stack: z.array(z.string()) })
    ),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
    education: z.array(z.object({ degree: z.string(), school: z.string(), period: z.string() })),
    highlights: z.array(z.object({ title: z.string(), body: z.string() }))
});

export async function saveResume(_: Result, f: FormData): Promise<Result> {
    await requireAdmin();
    let json: unknown;
    try {
        json = JSON.parse(str(f, 'json'));
    } catch (e) {
        return { ok: false, msg: `Not valid JSON: ${(e as Error).message}` };
    }
    const parsed = resumeSchema.safeParse(json);
    if (!parsed.success) {
        const i = parsed.error.issues[0];
        return { ok: false, msg: `${i.path.join('.')}: ${i.message}` };
    }
    const key = str(f, 'lang') === 'fr' ? 'resume_fr' : 'resume';
    await sql`insert into content (key, data) values (${key}, ${JSON.stringify(parsed.data)}::jsonb) on conflict (key) do update set data = excluded.data`;
    refresh();
    return { ok: true, msg: key === 'resume_fr' ? 'French resume saved.' : 'Resume saved.' };
}
