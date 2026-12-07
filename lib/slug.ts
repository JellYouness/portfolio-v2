// "AVSM Volleyball Club" -> "avsm-volleyball-club". Case-study URLs come from the project name.
export const slug = (name: string) =>
    name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

// Only projects with a written need and build get a page: empty pages would hurt search ranking.
export const hasCaseStudy = (p: { need: string; built: string }) => Boolean(p.need?.trim() && p.built?.trim());
