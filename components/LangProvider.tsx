'use client';
import { createContext, useContext } from 'react';
import { localPath, tr, type Lang } from '@/lib/i18n';

const LangCtx = createContext<Lang>('en');

export const LangProvider = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => <LangCtx.Provider value={lang}>{children}</LangCtx.Provider>;

/** `t("Work")` translates, `h("/#Contact")` points a link at the same language. */
export const useT = () => {
    const lang = useContext(LangCtx);
    return { lang, t: (s: string) => tr(lang, s), h: (path: string) => localPath(lang, path) };
};

/** Translated text inside markup that has no hook of its own, e.g. the decorative mocks. */
export const Tx = ({ children }: { children: string }) => <>{useT().t(children)}</>;
