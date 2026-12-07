import { fr } from './fr';

// English lives at /, French at /fr. Strings are keyed by their English text: English needs no lookup,
// and a string missing from lib/fr.ts falls back to English instead of breaking the page.
export type Lang = 'en' | 'fr';
export const langs: Lang[] = ['en', 'fr'];

export const tr = (lang: Lang, s: string) => (lang === 'fr' ? (fr[s] ?? s) : s);

/** Path in the given language: "/#Contact" -> "/fr#Contact", "/resume" -> "/fr/resume". */
export const localPath = (lang: Lang, path: string) => {
    if (lang === 'en') return path;
    if (path === '/') return '/fr';
    if (path.startsWith('/#')) return `/fr${path.slice(1)}`;
    return `/fr${path}`;
};

/** "Built at CyberScale" -> "Réalisé chez CyberScale"; other credits go through the dictionary. */
export const credit = (lang: Lang, text: string) => (lang === 'fr' && text.startsWith('Built at ') ? `Réalisé chez ${text.slice(9)}` : tr(lang, text));
