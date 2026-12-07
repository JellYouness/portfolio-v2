"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ExternalLink, Menu, X } from "lucide-react";
import Logo from "@/assets/Logo.png";
import ThemeButton from "./ThemeButton";
import { Stroke } from "./Doodle";
import { useT } from "./LangProvider";
import LangSelect from "./LangSelect";

const links = [
  { label: "Work", id: "Projects" },
  { label: "About", id: "About" },
  { label: "Skills", id: "Skills" },
];

// Hand-drawn underline, same stroke language as the hero. Keyed by the active link so it redraws on change.
const Squiggle = () => (
  <svg
    aria-hidden
    viewBox="0 0 100 12"
    preserveAspectRatio="none"
    className="pointer-events-none absolute -bottom-2 left-0 h-2.5 w-full text-primary-main"
  >
    <Stroke d="M 3 7 C 25 2, 45 11, 65 6 C 80 3, 90 8, 97 5" width={2.5} />
  </svg>
);

const NavBar = () => {
  const pathname = usePathname();
  const { lang, t, h } = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section sits in the middle band of the viewport.
  useEffect(() => {
    const sections = ["Home", ...links.map((l) => l.id), "Contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return setActive(null);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The admin dashboard has its own header.
  if (pathname.startsWith("/admin")) return null;

  const onResume = pathname.endsWith("/resume");
  const solid = scrolled || open;
  const focus =
    "rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-main";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid
          ? "border-b border-primary-main/15 bg-background/85 backdrop-blur-md dark:bg-gray-900/85"
          : "border-b border-transparent"
      }`}
    >
      <nav aria-label={t("Main")} className="mx-auto flex h-16 w-11/12 max-w-6xl items-center justify-between sm:h-[4.5rem]">
        <Link href={h("/#Home")} onClick={() => setOpen(false)} className={`flex items-center gap-2.5 ${focus}`}>
          <Image src={Logo} alt="" width={36} height={36} quality={100} placeholder="blur" priority />
          <span className="text-lg font-semibold tracking-[-0.01em]">Youness Jellouli</span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-8">
            {links.map(({ label, id }) => {
              const isActive = !onResume && active === id;
              return (
                <li key={id}>
                  <Link
                    href={h(`/#${id}`)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative font-medium transition-colors ${focus} ${
                      isActive
                        ? "text-gray-900 dark:text-white"
                        : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                    }`}
                  >
                    {t(label)}
                    {isActive && <Squiggle key={id} />}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href={h("/resume")}
                target="_blank"
                rel="noopener"
                aria-current={onResume ? "page" : undefined}
                className={`relative inline-flex items-center gap-1 font-medium transition-colors ${focus} ${
                  onResume
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
                }`}
              >
                {t("Resume")}
                <ExternalLink size={15} aria-hidden className="text-primary-main" />
                <span className="sr-only">{t("(opens in a new tab)")}</span>
                {onResume && <Squiggle />}
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-4">
            <ThemeButton />
            <Link href={h("/#Contact")} className={`btn !py-1.5 font-medium ${focus}`}>
              {t("Start a project")}
            </Link>
            <LangSelect path={pathname} lang={lang} focus={focus} />
          </div>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <LangSelect path={pathname} lang={lang} focus={focus} />
          <ThemeButton />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("Close menu") : t("Open menu")}
            onClick={() => setOpen((o) => !o)}
            className={`-mr-2 flex h-10 w-10 items-center justify-center ${focus}`}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-primary-main/15 md:hidden"
      >
        <ul className="mx-auto flex w-11/12 max-w-6xl flex-col py-4">
          {[...links.map((l) => ({ label: t(l.label), href: h(`/#${l.id}`) })), { label: t("Resume"), href: h("/resume"), external: true }].map(
            ({ label, href, external }: { label: string; href: string; external?: boolean }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  {...(external && { target: "_blank", rel: "noopener" })}
                  className={`flex items-center gap-1 py-3 text-2xl font-semibold tracking-[-0.02em] ${focus}`}
                >
                  {label}
                  {external && (
                    <>
                      <ExternalLink size={20} aria-hidden className="text-primary-main" />
                      <span className="sr-only">{t("(opens in a new tab)")}</span>
                    </>
                  )}
                </Link>
              </li>
            ),
          )}
          <li className="pt-4 pb-2">
            <Link href={h("/#Contact")} onClick={() => setOpen(false)} className={`btn block text-center text-lg ${focus}`}>
              {t("Start a project")}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default NavBar;
