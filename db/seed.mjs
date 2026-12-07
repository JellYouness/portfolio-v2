// One-off: copy the content that used to live in components/Projects.tsx, Techs.tsx and utils/resumeData.ts into Neon.
// Run: node --env-file=.env.local db/seed.mjs   (skips any table that already has rows)
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

const tones = {
    sky: ['#0284c7', '#0369a1', '#38bdf8'],
    green: ['#16a34a', '#15803d', '#4ade80'],
    orange: ['#ea580c', '#c2410c', '#fb923c'],
    violet: ['#7c3aed', '#6d28d9', '#a78bfa']
};

const featured = [
    {
        name: 'ValetPass', kind: 'Digital valet platform', year: '2026', image: '/images/projects/valetpass.png',
        need: 'Palaces, riads and event venues still ran valet parking on paper tickets.',
        built: 'Valet passes in Apple Wallet and Google Wallet. Guests request their car with a tap, and the valet team sees every request in real time.',
        stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'], href: 'https://valetpass.ma', label: 'valetpass.ma', note: 'no more paper tickets', credit: 'Built at SBS Data Factory', tone: tones.sky
    },
    {
        name: 'AVSM Volleyball Club', kind: 'Club website + admin CMS', year: '2025', image: '/images/projects/avsm.png',
        need: 'A Casablanca volleyball club needed one place for fans and members, and a way for staff to publish results, news and photos without calling a developer.',
        built: 'The public site (teams, matches, rankings, news, gallery, sponsors) and a private admin panel where the staff update everything themselves.',
        stack: ['Next.js', 'TypeScript', 'Drizzle', 'Postgres', 'S3', 'Resend'], href: 'https://avsm.ma', label: 'avsm.ma', note: 'staff update it themselves', tone: tones.green
    },
    {
        name: 'Appart Ali', kind: 'Booking platform with AI assistant', year: '2025', image: '/images/projects/appart-ali.png',
        need: 'A short-stay apartment business wanted guests to find and book its flats directly, on top of the Guesty system it already used.',
        built: "Listings pulled live from the Guesty API, search and filters, Stripe payments, accounts, and an AI assistant that answers guests' questions.",
        stack: ['Next.js', 'Prisma', 'Stripe', 'Redis', 'OpenAI'], href: 'https://appartali.com', label: 'appartali.com', note: 'an AI answers the guests', tone: tones.orange
    },
    {
        name: 'Wifina', kind: 'Loan calculator and pre-approval', year: '2024–25', image: '/images/projects/wifina.png',
        need: 'A Belgian lending platform wanted visitors to work out their monthly payments and get a pre-approval answer online.',
        built: 'The loan calculators and the step-by-step pre-approval flow, with a Laravel API behind them.',
        stack: ['Next.js', 'TypeScript', 'Laravel', 'MUI'], href: 'https://wifina.be', label: 'wifina.be', note: 'answer in minutes, online', credit: 'Built at CyberScale', tone: tones.violet
    }
];

const more = [
    { name: 'Oussama Idrissi', kind: 'Portfolio for a video editor and motion designer', year: '2026', image: '/images/projects/idr.png', label: 'idrissioussama.com', href: 'https://www.idrissioussama.com' },
    { name: 'oDoc', kind: 'Medical practice management, in progress', year: '2025', image: '/images/projects/odoc.png', label: 'odoc.ma', href: 'https://odoc.ma', credit: 'Built at SBS Data Factory' },
    { name: 'Zen Hotel', kind: 'Hotel website with room booking', year: '2025', image: '/images/projects/zen-hotel.png', label: 'zen-hotel.vercel.app', href: 'https://zen-hotel.vercel.app/' },
    { name: 'IBC skills tool', kind: 'Data tool for a French region', year: '2024–25', image: '/images/projects/ibc.png', label: 'besoins-competences.fr', href: 'https://www.besoins-competences.fr/', credit: 'Built at CyberScale' },
    { name: 'Invoicr', kind: 'Invoicing SaaS, side project', year: '2025', image: '/images/projects/invoicr.png', label: 'invoicrapp.com', href: 'https://invoicrapp.com' },
    { name: 'PetTracker Pro', kind: 'GPS pet tracking app, side project', year: '2025', image: '/images/projects/pet-tracker.png', label: 'iOS · Android', href: null },
    { name: 'Travel Flow', kind: 'Route planner (travelling-salesman)', year: '2024', image: '/images/projects/travel-flow.png', label: 'travel-flow-tsp.vercel.app', href: 'https://travel-flow-tsp.vercel.app/' }
];

const R = { sbs: 'SBS Data Factory', smi: 'SMIAfrica', cyber: 'CyberScale', istech: 'IS-TECH', palmeraie: 'Palmeraie Country Club', hpc: 'UM6P HPC-AI hackathon (Toubkal supercomputer)' };
const r = (...k) => k.map((x) => R[x]);
const next = ['ValetPass', 'AVSM', 'Appart Ali', 'Wifina'];
// [name, icon, projects, roles, hex]
const groups = {
    interface: [
        ['React', 'react', next, r('sbs', 'smi', 'cyber', 'istech')],
        ['Next.js', 'nextdotjs', [...next, 'Invoicr', 'Oussama Idrissi'], r('sbs', 'smi', 'cyber')],
        ['React Native', 'react', ['PetTracker Pro']],
        ['TanStack Query', 'reactquery', [], r('sbs', 'smi')],
        ['Redux', 'redux', [], r('istech')],
        ['Tailwind', 'tailwindcss', ['ValetPass']],
        ['MUI', 'mui', ['Wifina'], r('smi', 'cyber', 'istech')],
        ['shadcn/ui', 'shadcnui'],
        ['i18next', 'i18next', [], r('smi')]
    ],
    backend: [
        ['Node.js', 'nodedotjs', [], r('sbs')],
        ['NestJS', 'nestjs', [], r('sbs')],
        ['Express', 'express'],
        ['Laravel', 'laravel', ['Wifina'], r('smi', 'cyber', 'istech')],
        ['REST APIs', 'lucide:Webhook', ['Wifina'], r('sbs', 'smi', 'cyber', 'istech'), '#0EA5E9'],
        ['Auth & RBAC', 'lucide:ShieldCheck', ['Appart Ali'], r('sbs', 'smi', 'istech'), '#22C55E'],
        ['BullMQ', 'lucide:ListOrdered', [], r('sbs'), '#E11D48'],
        ['Pusher', 'pusher', [], r('smi')],
        ['Stripe', 'stripe', ['Appart Ali'], r('sbs')],
        ['Resend', 'resend', ['AVSM']],
        ['Puppeteer', 'puppeteer', [], r('cyber')],
        ['Cheerio', 'cheerio', [], r('cyber')]
    ],
    data: [
        ['PostgreSQL', 'postgresql', ['AVSM'], r('sbs')],
        ['MySQL', 'mysql', [], r('cyber', 'istech', 'palmeraie')],
        ['MongoDB', 'mongodb'],
        ['Redis', 'redis', ['Appart Ali'], r('sbs')],
        ['Supabase', 'supabase', ['ValetPass', 'PetTracker Pro'], r('sbs')],
        ['Prisma', 'prisma', ['Appart Ali']],
        ['TypeORM', 'typeorm', [], r('sbs')],
        ['Drizzle', 'drizzle', ['AVSM']],
        ['Neon', 'neon', ['AVSM']]
    ],
    'ci/cd & cloud': [
        ['Git', 'git'],
        ['GitHub Actions', 'githubactions', [], r('sbs')],
        ['Docker', 'docker', [], r('sbs')],
        ['Jest', 'jest'],
        ['Vercel', 'vercel', ['Zen Hotel', 'Travel Flow']],
        ['Google Cloud', 'googlecloud', [], r('cyber')],
        ['Cloudflare', 'cloudflare'],
        ['Shopify', 'shopify', ['GUVAE']],
        ['Expo', 'expo', ['PetTracker Pro']]
    ],
    languages: [
        ['TypeScript', 'typescript', ['ValetPass', 'AVSM', 'Appart Ali', 'Wifina', 'Invoicr', 'PetTracker Pro'], r('sbs')],
        ['JavaScript', 'javascript', [], r('istech', 'palmeraie')],
        ['PHP', 'php', [], r('smi', 'cyber', 'istech', 'palmeraie')],
        ['SQL', 'lucide:Database', [], r('sbs', 'cyber', 'istech', 'palmeraie'), '#0284C7'],
        ['Python', 'python']
    ],
    ai: [
        ['Claude Code', 'claude'],
        ['Cursor', 'cursor'],
        ['Copilot', 'githubcopilot'],
        ['OpenAI API', 'lucide:Sparkles', ['Appart Ali'], [], '#10A37F'],
        ['Ollama', 'ollama'],
        ['n8n', 'n8n'],
        ['CUDA', 'nvidia', [], r('hpc')]
    ]
};

const [{ n: projectCount }] = await sql`select count(*)::int as n from projects`;
if (projectCount === 0) {
    for (const [i, p] of featured.entries())
        await sql`insert into projects (section, position, name, kind, year, image, need, built, stack, href, label, note, credit, accent, accent_ink, accent_ink_dark)
            values ('featured', ${i}, ${p.name}, ${p.kind}, ${p.year}, ${p.image}, ${p.need}, ${p.built}, ${p.stack}, ${p.href}, ${p.label}, ${p.note}, ${p.credit ?? null}, ${p.tone[0]}, ${p.tone[1]}, ${p.tone[2]})`;
    for (const [i, p] of more.entries())
        await sql`insert into projects (section, position, name, kind, year, image, href, label, credit) values ('more', ${i}, ${p.name}, ${p.kind}, ${p.year}, ${p.image}, ${p.href}, ${p.label}, ${p.credit ?? null})`;
    console.log('projects seeded');
}

const [{ n: skillCount }] = await sql`select count(*)::int as n from skills`;
if (skillCount === 0) {
    let pos = 0;
    for (const [group, rows] of Object.entries(groups))
        for (const [name, icon, projects = [], roles = [], hex = null] of rows)
            await sql`insert into skills (group_name, position, name, icon, hex, projects, roles) values (${group}, ${pos++}, ${name}, ${icon}, ${hex}, ${projects}, ${roles})`;
    console.log('skills seeded');
}

const [{ n: contentCount }] = await sql`select count(*)::int as n from content where key = 'resume'`;
if (contentCount === 0) {
    // utils/resumeData.ts is TypeScript; tsx-free trick: strip the type assertion and import it as a data URL.
    const { readFileSync } = await import('node:fs');
    const src = readFileSync(new URL('../utils/resumeData.ts', import.meta.url), 'utf8').replace(/ as \[string, string\]\[\]/g, '');
    const m = await import('data:text/javascript,' + encodeURIComponent(src));
    const data = { resume: m.resume, experience: m.resumeExperience, skills: m.resumeSkills, education: m.education, highlights: m.highlights };
    await sql`insert into content (key, data) values ('resume', ${JSON.stringify(data)}::jsonb)`;
    console.log('resume seeded');
}
