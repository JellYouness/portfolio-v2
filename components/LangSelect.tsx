"use client";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { localPath, type Lang } from "@/lib/i18n";
import { serviceIn, services } from "@/lib/services";

// The same page in the other language. Service slugs differ per language; everything else only gains or loses /fr.
const pathIn = (target: Lang, path: string, lang: Lang) => {
  if (target === lang) return path;
  const bare = lang === "fr" ? path.replace(/^\/fr(?=\/|$)/, "") || "/" : path;
  const m = bare.match(/^\/services\/([^/]+)$/);
  const key = m && services[lang].find((s) => s.slug === m[1])?.key;
  return localPath(target, key ? `/services/${serviceIn(target, key).slug}` : bare);
};

// Drawn flags: emoji flags render as plain letters on Windows.
const France = () => (
  <svg viewBox="0 0 3 2" aria-hidden className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/10">
    <path fill="#002654" d="M0 0h1v2H0z" />
    <path fill="#fff" d="M1 0h1v2H1z" />
    <path fill="#CE1126" d="M2 0h1v2H2z" />
  </svg>
);
const UK = () => {
  const id = useId(); // the flag renders more than once per page, so clip ids must be unique
  return (
  <svg viewBox="0 0 60 30" aria-hidden className="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/10" preserveAspectRatio="none">
    <clipPath id={`${id}s`}><path d="M0 0v30h60V0z" /></clipPath>
    <clipPath id={`${id}t`}><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
    <g clipPath={`url(#${id}s)`}>
      <path fill="#012169" d="M0 0v30h60V0z" />
      <path stroke="#fff" strokeWidth="6" d="M0 0l60 30m0-30L0 30" />
      <path stroke="#C8102E" strokeWidth="4" d="M0 0l60 30m0-30L0 30" clipPath={`url(#${id}t)`} />
      <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
      <path stroke="#C8102E" strokeWidth="6" d="M30 0v30M0 15h60" />
    </g>
  </svg>
  );
};

const options: { lang: Lang; label: string; Flag: () => React.ReactElement }[] = [
  { lang: "en", label: "English", Flag: UK },
  { lang: "fr", label: "Français", Flag: France },
];

// Language picker in the header. Links, not a <select>: each language has its own root layout, so switching is a page load.
const LangSelect = ({ path, lang, focus }: { path: string; lang: Lang; focus: string }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId(); // desktop and mobile headers each render one
  const current = options.find((o) => o.lang === lang)!;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={lang === "fr" ? "Langue : Français" : "Language: English"}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 rounded-full border border-primary-main/30 px-2.5 py-2 transition-colors hover:border-primary-main ${focus}`}
      >
        <current.Flag />
        <ChevronDown aria-hidden className={`h-3.5 w-3.5 text-gray-500 transition-transform duration-200 dark:text-gray-400 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className="absolute right-0 top-full mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-xl shadow-gray-900/10 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/40"
      >
        {options.map(({ lang: l, label, Flag }) => (
          <li key={l}>
            <a
              href={pathIn(l, path, lang)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              aria-label={label}
              title={label}
              className={`flex items-center px-3 py-2 transition-colors hover:bg-primary-main/10 focus-visible:bg-primary-main/10 focus-visible:outline-none ${l === lang ? "bg-primary-main/10" : ""}`}
            >
              <Flag />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LangSelect;
