import { Cloud, Code2, Sparkles } from 'lucide-react';
import {
    siCheerio,
    siClaude,
    siCloudflare,
    siCursor,
    siDocker,
    siDrizzle,
    siExpo,
    siExpress,
    siFormik,
    siGit,
    siGithubactions,
    siGithubcopilot,
    siGoogle,
    siGooglecloud,
    siI18next,
    siJavascript,
    siJest,
    siLaravel,
    siLeaflet,
    siMongodb,
    siMui,
    siMysql,
    siN8n,
    siNeon,
    siNestjs,
    siNextdotjs,
    siNodedotjs,
    siOllama,
    siPhp,
    siPostgresql,
    siPrisma,
    siPuppeteer,
    siPusher,
    siPython,
    siReact,
    siReactquery,
    siRedis,
    siRedux,
    siResend,
    siRust,
    siShadcnui,
    siShopify,
    siStripe,
    siSupabase,
    siSvelte,
    siTailwindcss,
    siTanstack,
    siTauri,
    siTypeorm,
    siTypescript,
    siVercel,
    type SimpleIcon
} from 'simple-icons';

// Brand marks from simple-icons, drawn in each brand's own colour. Several names can share one mark.
const icons: Record<string, SimpleIcon> = {
    'Next.js': siNextdotjs,
    TypeScript: siTypescript,
    JavaScript: siJavascript,
    React: siReact,
    'React Native': siReact,
    'Node.js': siNodedotjs,
    Express: siExpress,
    NestJS: siNestjs,
    Laravel: siLaravel,
    'Laravel Sanctum': siLaravel,
    PHP: siPhp,
    Python: siPython,
    Supabase: siSupabase,
    Tailwind: siTailwindcss,
    Drizzle: siDrizzle,
    Postgres: siPostgresql,
    PostgreSQL: siPostgresql,
    'Neon Postgres': siNeon,
    MySQL: siMysql,
    MongoDB: siMongodb,
    Resend: siResend,
    Prisma: siPrisma,
    TypeORM: siTypeorm,
    Stripe: siStripe,
    Redis: siRedis,
    MUI: siMui,
    'MUI Data Grid': siMui,
    'React Query': siReactquery,
    'TanStack Query': siReactquery,
    'TanStack Router': siTanstack,
    'TanStack Start': siTanstack,
    Redux: siRedux,
    'Redux Toolkit': siRedux,
    Formik: siFormik,
    'shadcn/ui': siShadcnui,
    Pusher: siPusher,
    i18next: siI18next,
    Puppeteer: siPuppeteer,
    Cheerio: siCheerio,
    Leaflet: siLeaflet,
    'Google APIs': siGoogle,
    'Google Cloud': siGooglecloud,
    Docker: siDocker,
    Git: siGit,
    'GitHub Actions': siGithubactions,
    Vercel: siVercel,
    Cloudflare: siCloudflare,
    Jest: siJest,
    Shopify: siShopify,
    Liquid: siShopify,
    Expo: siExpo,
    Tauri: siTauri,
    Rust: siRust,
    Svelte: siSvelte,
    'Claude Code': siClaude,
    Cursor: siCursor,
    'GitHub Copilot': siGithubcopilot,
    Ollama: siOllama,
    n8n: siN8n
};

// Tools simple-icons does not carry get a generic icon, tinted with the brand colour where there is one.
const fallback: Record<string, { Icon: typeof Cloud; hex?: string }> = {
    S3: { Icon: Cloud, hex: 'FF9900' },
    'Microsoft cloud': { Icon: Cloud, hex: '0078D4' },
    OpenAI: { Icon: Sparkles },
    'OpenAI API': { Icon: Sparkles }
};

const luminance = (hex: string) => {
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Near-black and dark-slate marks (Next.js, Vercel, Prisma...) keep the text colour so they stay visible in dark mode;
// very light marks (Drizzle's lime...) use the text colour in light mode and their brand colour in dark mode.
const tint = (hex?: string): { className: string; style?: React.CSSProperties } => {
    if (!hex || luminance(hex) < 0.25) return { className: '' };
    if (luminance(hex) > 0.7) return { className: 'dark:text-[var(--brand)]', style: { '--brand': `#${hex}` } as React.CSSProperties };
    return { className: '', style: { color: `#${hex}` } };
};

export const TechLogo = ({ name }: { name: string }) => {
    const icon = icons[name];
    if (icon) {
        const t = tint(icon.hex);
        return (
            <svg aria-hidden viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 ${t.className}`} style={t.style} fill="currentColor">
                <path d={icon.path} />
            </svg>
        );
    }
    const { Icon, hex } = fallback[name] ?? { Icon: Code2 };
    const t = tint(hex);
    return <Icon aria-hidden className={`h-4 w-4 shrink-0 ${t.className}`} style={t.style} />;
};

// "Next.js • TypeScript • ..." line with a logo before each name, as on the main page's projects.
export const StackLine = ({ stack, dot = 'text-primary-main' }: { stack: string[]; dot?: string }) => (
    <ul className="flex flex-wrap items-center gap-y-2 text-sm font-medium text-gray-700 dark:text-gray-200">
        {stack.map((s, i) => (
            <li key={s} className="flex items-center">
                {i > 0 && (
                    <span aria-hidden className={`mx-2.5 ${dot}`}>
                        •
                    </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                    <TechLogo name={s} />
                    {s}
                </span>
            </li>
        ))}
    </ul>
);
