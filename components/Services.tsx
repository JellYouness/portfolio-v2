"use client";
import Link from "next/link";
import { Tx, useT } from "./LangProvider";
import { serviceIn } from "@/lib/services";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Transition,
  type Variants,
} from "framer-motion";
import {
  Bug,
  Check,
  CreditCard,
  Rocket,
  ShoppingBag,
  ShoppingCart,
  Star,
} from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { hand } from "./hand";

// Mini UI illustrations: each service shows a tiny piece of what the client gets.
// Each one plays its full entrance the first time its card scrolls into view. Later visits keep everything
// in place and only replay the parts marked with an `again` variant (notes rewrite, small wiggles).
// Cards also react on hover. Motion lives on wrappers so it never fights the CSS hover transforms.

export const ease = [0.16, 1, 0.3, 1] as const;
// How many times the illustration has played (0 = not yet); lets non-variant animations (count-ups) follow it.
export const PlayCtx = createContext(0);

// Variant label for a block: "hide" until first seen, "show" on the first visit, "rest" while away,
// "again" on every later visit.
export const usePlays = (ref: React.RefObject<Element | null>, amount: number) => {
  const inView = useInView(ref, { amount });
  const reduce = useReducedMotion();
  const [s, set] = useState({ label: "hide", plays: 0 });
  useEffect(() => {
    set((p) =>
      inView
        ? { label: p.plays ? "again" : "show", plays: p.plays + 1 }
        : { label: p.plays ? "rest" : "hide", plays: p.plays },
    );
  }, [inView]);
  return reduce
    ? { plays: 1, initial: false as const, animate: "show" }
    : { plays: s.plays, initial: "hide", animate: s.label };
};
export const T = (delay: number, duration = 0.6): Transition => ({
  duration,
  ease,
  delay,
});
export const S = (
  delay: number,
  stiffness = 380,
  damping = 14,
): Transition => ({
  type: "spring",
  stiffness,
  damping,
  delay,
});
// hide = start state, show = first entrance, rest = snap to the end state while off screen,
// again = what a revisit plays: nothing by default, the entrance again with `true`, or a custom variant.
type Vals = Record<string, unknown>;
export const v = (
  hide: Vals,
  show: Vals,
  t: Transition,
  again?: true | Vals,
): Variants => {
  const end = Object.fromEntries(
    Object.entries(show).map(([k, x]) => [k, Array.isArray(x) ? x.at(-1) : x]),
  );
  const still = { ...end, transition: { duration: 0 } };
  const replay = Object.fromEntries(
    Object.entries(show).map(([k, x]) => [k, Array.isArray(x) ? x : [hide[k] ?? x, x]]),
  );
  return {
    hide: { ...hide, transition: { duration: 0 } },
    show: { ...show, transition: t },
    rest: still,
    // custom variants keep the end values: framer reverts any value left out back to `initial` (hidden)
    again:
      again === true
        ? { ...replay, transition: t }
        : again
          ? { ...end, ...again }
          : still,
  };
};
// small wiggle to pull the eye on a revisit
export const wiggle = (delay: number, r = 0) => ({
  rotate: [r, r - 8, r + 6, r - 3, r],
  transition: { delay, duration: 0.6, ease: "easeInOut" },
});
const wipe = (delay: number, again?: true) =>
  v({ scaleX: 0 }, { scaleX: 1 }, T(delay, 0.45), again);

const bar = "rounded-full bg-gray-300 dark:bg-gray-600";
const win =
  "rounded-xl border border-gray-200 bg-white shadow-xl shadow-black/20 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30";

// Shopify mark (Simple Icons path), in Shopify's own green.
const ShopifyLogo = ({ className }: { className: string }) => (
  <svg
    role="img"
    aria-label="Shopify"
    viewBox="0 0 24 24"
    className={className}
  >
    <path
      fill="#95BF47"
      d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z"
    />
  </svg>
);

// Types `text` one letter at a time while the card (the nearest .group) is hovered; clears on leave.
const Typewriter = ({
  text,
  delay = 300,
  speed = 70,
}: {
  text: string;
  delay?: number;
  speed?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  text = useT().t(text);
  useEffect(() => {
    const card = ref.current?.closest(".group");
    if (!card) return;
    let timer: ReturnType<typeof setTimeout>;
    const type = (i: number) => {
      setN(i);
      if (i < text.length) timer = setTimeout(() => type(i + 1), speed);
    };
    const enter = () => (timer = setTimeout(() => type(1), delay));
    const leave = () => {
      clearTimeout(timer);
      setN(0);
    };
    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);
    return () => {
      clearTimeout(timer);
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  }, [text, delay, speed]);
  return (
    <span
      ref={ref}
      className="whitespace-nowrap text-[8px] font-medium leading-none text-gray-800 dark:text-gray-100"
    >
      {text.slice(0, n)}
    </span>
  );
};

const Dots = () => (
  <div className="flex gap-1.5">
    {[0, 1, 2].map((i) => (
      <span
        key={i}
        className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-600"
      />
    ))}
  </div>
);

// Handwritten note that "writes" itself left to right.
const HandNote = ({
  children,
  className,
  delay,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
}) => (
  <motion.span
    aria-hidden
    variants={v(
      { clipPath: "inset(-40% 100% -40% -20%)" },
      { clipPath: "inset(-40% -20% -40% -20%)" },
      { duration: 0.8, ease: "easeOut", delay },
      true,
    )}
    className={`${hand.className} pointer-events-none absolute text-xl leading-none text-white ${className}`}
  >
    {children}
  </motion.span>
);

// Websites: the browser rises, then a full landing page builds itself (nav, hero, logos, features, reviews),
// and the admin panel lands on top.
const WebsiteMock = () => (
  <>
    <motion.div
      variants={v({ opacity: 0, y: 40 }, { opacity: 1, y: 0 }, T(0))}
      className={`${win} absolute left-5 top-5 w-[63%] sm:left-6`}
    >
      <div className="flex items-center gap-3 border-b border-gray-200 px-3 py-2 dark:border-gray-700">
        <Dots />
        <span className="truncate rounded-full bg-gray-100 px-3 py-0.5 text-[10px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          yourbusiness.ma
        </span>
      </div>
      <div className="h-[11.5rem] overflow-hidden">
        <div className="transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-20">
          {/* nav */}
          <div className="flex items-center justify-between px-4 py-2.5">
            <motion.span
              variants={wipe(0.3)}
              className="h-2.5 w-10 origin-left rounded-full bg-[var(--accent)]"
            />
            <div className="flex items-center gap-2">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  variants={v(
                    { opacity: 0 },
                    { opacity: 1 },
                    T(0.35 + i * 0.05, 0.3),
                  )}
                  className={`${bar} h-1.5 w-5`}
                />
              ))}
              <motion.span
                variants={v({ scale: 0 }, { scale: 1 }, S(0.5))}
                className="h-3.5 w-10 rounded-full bg-gray-900 dark:bg-white"
              />
            </div>
          </div>
          {/* hero: copy + CTAs on the left, image on the right */}
          <div className="grid grid-cols-5 items-center gap-3 px-4 pt-1">
            <div className="col-span-3 flex flex-col gap-1.5">
              <motion.span
                variants={v({ opacity: 0 }, { opacity: 1 }, T(0.45, 0.3))}
                className="h-2.5 w-14 rounded-full bg-[var(--accent-soft)]"
              />
              <motion.span
                variants={wipe(0.5, true)}
                className="h-3 w-full origin-left rounded-full bg-gray-800 dark:bg-gray-200"
              />
              <motion.span
                variants={wipe(0.58, true)}
                className="h-3 w-4/5 origin-left rounded-full bg-gray-800 dark:bg-gray-200"
              />
              <motion.span
                variants={wipe(0.66, true)}
                className={`${bar} h-1.5 w-11/12 origin-left`}
              />
              <div className="mt-1.5 flex gap-1.5">
                <motion.span
                  variants={v({ scale: 0 }, { scale: 1 }, S(0.8))}
                  className="h-4 w-12 rounded-full bg-[var(--accent)]"
                />
                <motion.span
                  variants={v({ scale: 0 }, { scale: 1 }, S(0.88))}
                  className="h-4 w-10 rounded-full border border-gray-300 dark:border-gray-600"
                />
              </div>
            </div>
            <motion.div
              variants={v(
                { opacity: 0, scale: 0.8, rotate: -4 },
                { opacity: 1, scale: 1, rotate: 0 },
                S(0.7, 260, 18),
              )}
              className="col-span-2 h-20 overflow-hidden rounded-lg bg-[var(--accent-soft)]"
            >
              <svg
                viewBox="0 0 100 60"
                preserveAspectRatio="xMidYMax slice"
                className="h-full w-full"
              >
                <circle
                  cx="74"
                  cy="18"
                  r="8"
                  className="fill-[var(--accent)] opacity-50"
                />
                <path
                  d="M0 60 L28 26 L46 44 L64 20 L100 60 Z"
                  className="fill-[var(--accent)] opacity-90"
                />
              </svg>
            </motion.div>
          </div>
          {/* "trusted by" logo strip */}
          <div className="mt-4 flex items-center justify-between gap-2 px-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                variants={v(
                  { opacity: 0 },
                  { opacity: 1 },
                  T(1 + i * 0.06, 0.3),
                )}
                className={`${bar} h-1.5 w-8`}
              />
            ))}
          </div>
          {/* features */}
          <div className="mt-4 grid grid-cols-3 gap-2 px-4">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                variants={v(
                  { opacity: 0, y: 12 },
                  { opacity: 1, y: 0 },
                  T(1.15 + i * 0.08, 0.5),
                )}
                className="flex flex-col gap-1 rounded-lg bg-gray-50 p-2 dark:bg-gray-800"
              >
                <span className="h-3.5 w-3.5 rounded-full bg-[var(--accent)]" />
                <span className="h-1.5 w-4/5 rounded-full bg-gray-800 dark:bg-gray-200" />
                <span className={`${bar} h-1 w-full`} />
              </motion.div>
            ))}
          </div>
          {/* reviews */}
          <div className="flex flex-col items-center gap-1.5 px-4 pb-4 pt-4">
            <div className="flex gap-0.5 text-amber-400">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-2.5 w-2.5 fill-current"
                  strokeWidth={0}
                />
              ))}
            </div>
            <span className={`${bar} h-1.5 w-2/3`} />
          </div>
        </div>
      </div>
    </motion.div>
    <motion.div
      variants={v(
        { opacity: 0, x: 90, rotate: 20 },
        { opacity: 1, x: 0, rotate: 0 },
        S(1.3, 200, 16),
      )}
      className="absolute right-4 top-14 w-[30%] sm:right-5"
    >
      <div
        className={`${win} rotate-3 p-3 transition-transform duration-500 ease-out motion-safe:group-hover:rotate-0`}
      >
        <p className="text-[10px] font-semibold text-gray-700 dark:text-gray-200">
          <Tx>{"Edit homepage"}</Tx>
        </p>
        <span className="mt-2 block text-[9px] text-gray-500 dark:text-gray-400">
          <Tx>{"Hero title"}</Tx>
        </span>
        <span className="mt-1 flex h-4 items-center rounded-md border border-gray-200 px-1 transition-colors duration-300 group-hover:border-[var(--accent)] dark:border-gray-700">
          <Typewriter text="Summer offer -20%" />
          <span className="ml-px h-2.5 w-px bg-gray-800 opacity-0 group-hover:animate-pulse group-hover:opacity-100 dark:bg-gray-100" />
        </span>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[9px] text-gray-500 dark:text-gray-400">
            <Tx>{"Show offer"}</Tx>
          </span>
          <span className="relative h-3.5 w-6 rounded-full bg-gray-300 transition-colors duration-300 group-hover:bg-[var(--accent)] dark:bg-gray-600">
            <span className="absolute left-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-white transition-transform duration-300 group-hover:translate-x-2.5" />
          </span>
        </div>
        <span className="mt-3 flex h-4 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[8px] font-semibold text-white">
          {/* appears once the title has finished typing */}
          <span className="opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-hover:[transition-delay:1500ms] group-hover:duration-300">
            <Tx>{"Save"}</Tx>
          </span>
        </span>
      </div>
    </motion.div>
    <HandNote
      delay={1.7}
      className="bottom-2 right-5 hidden -rotate-3 sm:block"
    >
      <Tx>{"you edit it yourself"}</Tx>
    </HandNote>
  </>
);

// Counts a number up (from 0 by default) each time its card plays.
export const CountUp = ({
  to,
  from = 0,
  delay = 0,
}: {
  to: number;
  from?: number;
  delay?: number;
}) => {
  const plays = useContext(PlayCtx);
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? to : from);
  const text = useTransform(mv, (n) => Math.round(n).toLocaleString("en-US"));
  useEffect(() => {
    if (reduce) return mv.set(to);
    if (!plays) return mv.set(from);
    mv.set(from); // counts up again on every visit
    const c = animate(mv, to, { duration: 1.4, delay, ease: [...ease] });
    return () => c.stop();
  }, [plays, reduce, to, from, delay, mv]);
  return <motion.span>{text}</motion.span>;
};

const chart = [30, 42, 38, 55, 60, 72, 80, 95];

// Web apps / SaaS: the dashboard zooms open, revenue counts up, the chart climbs, then a payment notification lands.
const AppMock = () => (
  <>
    <motion.div
      variants={v(
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1 },
        T(0, 0.5),
      )}
      className={`${win} absolute inset-x-6 top-5 flex h-48 overflow-hidden`}
    >
      <div className="flex w-9 flex-col items-center gap-2 border-r border-gray-200 py-3 dark:border-gray-700">
        {[
          "h-3 w-3 rounded bg-[var(--accent)]",
          `${bar} h-2 w-3`,
          `${bar} h-2 w-3`,
          `${bar} h-2 w-3`,
        ].map((c, i) => (
          <motion.span
            key={i}
            variants={v({ scale: 0 }, { scale: 1 }, S(0.35 + i * 0.07))}
            className={c}
          />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-3">
        <div className="flex items-start justify-between">
          <motion.div
            variants={v(
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0 },
              T(0.4, 0.4),
            )}
          >
            <p className="text-[9px] text-gray-500 dark:text-gray-400">
              <Tx>{"Revenue this month"}</Tx>
            </p>
            <p className="text-lg font-bold leading-tight tabular-nums text-gray-900 dark:text-white">
              <CountUp to={48250} delay={0.5} />{" "}
              <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                MAD
              </span>
            </p>
          </motion.div>
          <motion.span
            variants={v({ scale: 0 }, { scale: 1 }, S(1.6))}
            className="rounded-full bg-[var(--accent-soft)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--accent-ink)]"
          >
            +24%
          </motion.span>
        </div>
        <div className="flex h-12 items-end gap-1">
          {chart.map((h, i) => (
            <motion.span
              key={i}
              style={{ height: `${h}%` }}
              variants={v(
                { scaleY: 0 },
                { scaleY: 1 },
                S(0.6 + i * 0.07, 260, 18),
              )}
              className="flex-1 origin-bottom"
            >
              <span
                style={{ transitionDelay: `${i * 50}ms` }}
                className="block h-full origin-bottom rounded-t bg-[var(--accent)] transition-transform duration-500 ease-out motion-safe:scale-y-[0.6] motion-safe:group-hover:scale-y-100"
              />
            </motion.span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["Subscribers", 312],
            ["Bookings", 128],
          ].map(([label, n], i) => (
            <motion.div
              key={label}
              variants={v(
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0 },
                T(0.9 + i * 0.1, 0.4),
              )}
              className="rounded-lg bg-gray-100 px-2 py-1.5 dark:bg-gray-800"
            >
              <p className="text-[9px] text-gray-500 dark:text-gray-400">
                <Tx>{String(label)}</Tx>
              </p>
              <p className="text-xs font-bold tabular-nums text-gray-900 dark:text-white">
                <CountUp to={n as number} delay={1 + i * 0.1} />
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
    <motion.div
      variants={v(
        { opacity: 0, y: 24, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1 },
        S(2, 300, 18),
        wiggle(1.4),
      )}
      className={`${win} absolute bottom-2 right-3 flex items-center gap-2 px-2.5 py-1.5`}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-white">
        <CreditCard className="h-3 w-3" strokeWidth={2} />
      </span>
      <span className="leading-tight">
        <span className="block text-[9px] font-semibold text-gray-800 dark:text-gray-100">
          <Tx>{"New payment"}</Tx>
        </span>
        <span className="block text-[9px] font-semibold text-[var(--accent-ink)]">
          +490 MAD
        </span>
      </span>
    </motion.div>
  </>
);

// Shopify: the product drops in and bounces, the bag wiggles, "Add to cart" gets pressed, the cart shakes and gets its badge.
const ShopMock = () => (
  <>
    <motion.div
      variants={v({ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, S(0.9))}
      className={`${win} absolute left-4 top-4 flex items-center gap-1.5 px-2 py-1`}
    >
      <ShopifyLogo className="h-4 w-4" />
      <span className="hidden text-[10px] font-bold text-gray-800 dark:text-gray-100 sm:inline">
        Shopify
      </span>
    </motion.div>
    <div className="absolute inset-x-0 top-5 flex justify-center">
      <div className="relative">
        <motion.div
          variants={v(
            { opacity: 0, y: -160 },
            { opacity: 1, y: 0 },
            S(0.1, 300, 13),
          )}
          className={`${win} w-44 p-3`}
        >
          <div className="flex h-24 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
            <motion.span
              variants={v(
                { rotate: 0 },
                { rotate: [0, -14, 12, -6, 0] },
                { delay: 0.75, duration: 0.7, ease: "easeInOut" },
                true,
              )}
              className="inline-flex"
            >
              <ShoppingBag
                className="h-9 w-9 transition-transform duration-500 ease-out motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110"
                strokeWidth={1.5}
              />
            </motion.span>
          </div>
          <span className="mt-3 block h-2.5 w-24 rounded-full bg-gray-800 dark:bg-gray-200" />
          <span className="mt-1.5 block text-[11px] font-semibold text-gray-700 dark:text-gray-200">
            349 MAD
          </span>
          <motion.span
            variants={v(
              { scale: 1 },
              { scale: [1, 1, 0.86, 1.06, 1] },
              { delay: 1.1, duration: 0.5, times: [0, 0.2, 0.5, 0.8, 1] },
              true,
            )}
            className="mt-2 block rounded-full bg-[var(--accent)] py-1 text-center text-[10px] font-semibold text-white"
          >
            <Tx>{"Add to cart"}</Tx>
          </motion.span>
        </motion.div>
        {/* cart sits just off the product card's top-right corner */}
        <motion.div
          variants={v(
            { opacity: 0, x: 30, rotate: 0 },
            {
              opacity: [0, 1, 1, 1, 1, 1],
              x: [30, 0, 0, 0, 0, 0],
              rotate: [0, 0, 0, -16, 12, 0],
            },
            { delay: 0.3, duration: 1.7, times: [0, 0.25, 0.7, 0.8, 0.9, 1] },
          )}
          className="absolute -right-11 top-1 text-white"
        >
          <ShoppingCart className="h-6 w-6" strokeWidth={1.75} />
          <motion.span
            variants={v(
              { scale: 0 },
              { scale: [0, 1.5, 1] },
              { delay: 1.45, duration: 0.4 },
              true,
            )}
            className="absolute -right-2 -top-2"
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gray-900 text-[9px] font-bold text-white transition-transform duration-300 group-hover:scale-125">
              1
            </span>
          </motion.span>
        </motion.div>
        <HandNote
          delay={1.7}
          className="bottom-3 right-full mr-2 hidden -rotate-6 whitespace-nowrap sm:block"
        >
          <Tx>{"ready to sell"}</Tx>
        </HandNote>
      </div>
    </div>
  </>
);

// Care: a live site shows a "Checkout error" that turns into "Fixed", page speed climbs from slow (amber) to fast (green),
// then a "new feature live" notice lands. Fix, speed up, add: the three things care covers.
const CareMock = () => (
  <>
    <motion.div
      variants={v({ opacity: 0, y: 30 }, { opacity: 1, y: 0 }, T(0))}
      className={`${win} absolute left-5 top-5 w-[54%] sm:left-6`}
    >
      <div className="flex items-center gap-3 border-b border-gray-200 px-3 py-2 dark:border-gray-700">
        <Dots />
        <span className="truncate rounded-full bg-gray-100 px-3 py-0.5 text-[10px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          yourshop.ma/checkout
        </span>
      </div>
      <div className="flex flex-col gap-2 p-4">
        <span className="h-2.5 w-2/3 rounded-full bg-gray-800 dark:bg-gray-200" />
        <span className={`${bar} h-1.5 w-full`} />
        <span className={`${bar} h-1.5 w-4/5`} />
        {/* the bug: shows as an error, then flips to fixed */}
        <div className="relative mt-2 h-6">
          <motion.span
            variants={v(
              { opacity: 1, scale: 1 },
              { opacity: [1, 1, 0], scale: [1, 1, 0.8] },
              { delay: 0.6, duration: 1.4, times: [0, 0.7, 1] },
              true,
            )}
            className="absolute inset-y-0 left-0 flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 text-[10px] font-semibold text-red-600 dark:bg-red-500/15 dark:text-red-400"
          >
            <Bug className="h-3 w-3" strokeWidth={2.25} /> <Tx>Checkout error</Tx>
          </motion.span>
          <motion.span
            variants={v(
              { opacity: 0, scale: 0.6 },
              { opacity: [0, 0, 1], scale: [0.6, 0.6, 1] },
              { delay: 0.6, duration: 1.7, times: [0, 0.75, 1] },
              true,
            )}
            className="absolute inset-y-0 left-0 flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 text-[10px] font-semibold text-green-700 dark:bg-green-500/15 dark:text-green-400"
          >
            <Check className="h-3 w-3" strokeWidth={2.5} /> <Tx>Fixed</Tx>
          </motion.span>
        </div>
        <span className="mt-1 h-5 w-20 rounded-full bg-[var(--accent)]" />
      </div>
    </motion.div>

    {/* page speed gauge */}
    <motion.div
      variants={v({ opacity: 0, x: 40 }, { opacity: 1, x: 0 }, T(0.2))}
      className={`${win} absolute right-5 top-5 flex w-[34%] items-center gap-3 p-3 sm:right-6`}
    >
      <div className="relative h-14 w-14 shrink-0">
        <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90">
          <circle
            cx="30"
            cy="30"
            r="24"
            fill="none"
            strokeWidth="6"
            className="stroke-gray-200 dark:stroke-gray-700"
          />
          <motion.circle
            cx="30"
            cy="30"
            r="24"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            variants={v(
              { pathLength: 0, stroke: "#f59e0b" },
              {
                pathLength: [0, 0.38, 0.38, 0.96],
                stroke: ["#f59e0b", "#f59e0b", "#f59e0b", "#22c55e"],
              },
              {
                delay: 0.3,
                duration: 2.3,
                times: [0, 0.25, 0.45, 1],
                ease: "easeOut",
              },
              true,
            )}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold tabular-nums text-gray-900 dark:text-white">
          <CountUp from={38} to={96} delay={1.3} />
        </span>
      </div>
      <span className="text-[10px] font-semibold leading-tight text-gray-700 dark:text-gray-200">
        <Tx>{"Page"}</Tx>
        <br />
        <Tx>{"speed"}</Tx>
      </span>
    </motion.div>

    {/* new feature shipped */}
    <motion.div
      variants={v(
        { opacity: 0, y: 24, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1 },
        S(2.3, 300, 18),
        wiggle(2.4),
      )}
      className={`${win} absolute right-5 top-[7.5rem] flex w-[34%] items-center gap-2 px-2.5 py-2 sm:right-6`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white">
        <Rocket className="h-3.5 w-3.5" strokeWidth={2} />
      </span>
      <span className="leading-tight">
        <span className="block text-[9px] font-semibold text-gray-800 dark:text-gray-100">
          <Tx>{"New feature live"}</Tx>
        </span>
        <span className="block text-[9px] font-semibold text-[var(--accent-ink)]">
          <Tx>{"Booking page"}</Tx>
        </span>
      </span>
    </motion.div>

    <HandNote
      delay={2.6}
      className="bottom-3 left-7 -rotate-3 whitespace-nowrap"
    >
      <Tx>{"I keep it running"}</Tx>
    </HandNote>
  </>
);

const services = [
  {
    title: "Websites for businesses and clubs",
    href: "/services/website-development",
    body: "A fast, clear site your customers can find on Google, with an admin panel so you can change the content yourself.",
    includes: [
      "Design and build",
      "Admin / CMS",
      "SEO basics",
      "Domain and hosting",
    ],
    mock: <WebsiteMock />,
    span: "lg:col-span-3",
    tone: "[--accent:#16a34a] [--accent-ink:#15803d] dark:[--accent-ink:#4ade80]",
  },
  {
    title: "Web apps and SaaS",
    href: "/services/web-app-saas-development",
    body: "Booking, dashboards, client portals, internal tools: the logic, the database and the interface, built as one product.",
    includes: ["Accounts and roles", "Payments", "APIs", "Dashboards"],
    mock: <AppMock />,
    span: "lg:col-span-2",
    tone: "[--accent:#0284c7] [--accent-ink:#0369a1] dark:[--accent-ink:#38bdf8]",
  },
  {
    title: "Shopify stores",
    href: "/services/shopify-store-development",
    body: "An online shop set up and customized to your brand, ready to take orders in Morocco or abroad.",
    includes: ["Theme customization", "Catalogue", "Promotions", "Checkout"],
    mock: <ShopMock />,
    logo: <ShopifyLogo className="h-7 w-7 shrink-0" />,
    span: "lg:col-span-2",
    tone: "[--accent:#ea580c] [--accent-ink:#c2410c] dark:[--accent-ink:#fb923c]",
  },
  {
    title: "Care and improvements",
    href: "/services/website-maintenance",
    body: "Already have a site or app? I fix what is broken, speed it up and add the features you need next.",
    includes: ["Bug fixes", "Performance", "New features", "Monthly upkeep"],
    mock: <CareMock />,
    span: "lg:col-span-3",
    tone: "[--accent:#7c3aed] [--accent-ink:#6d28d9] dark:[--accent-ink:#a78bfa]",
  },
];

const Card = ({ s }: { s: (typeof services)[number] }) => {
  const { t, h, lang } = useT();
  const ref = useRef(null);
  // Each card watches itself, so every illustration plays when *its* card is on screen.
  const { plays, initial, animate } = usePlays(ref, 0.6);
  return (
    <li
      ref={ref}
      className={`group flex flex-col [--accent-soft:color-mix(in_srgb,var(--accent)_16%,transparent)] ${s.tone} overflow-hidden rounded-3xl border border-gray-200 bg-white transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_24px_48px_-24px_var(--accent)] motion-safe:hover:-translate-y-1 dark:border-gray-700/80 dark:bg-gray-900 ${s.span}`}
    >
      <div
        aria-hidden
        className="relative h-60 overflow-hidden bg-[var(--accent)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/25" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:14px_14px]" />
        <PlayCtx.Provider value={plays}>
          <motion.div
            className="absolute inset-0"
            initial={initial}
            animate={animate}
          >
            {s.mock}
          </motion.div>
        </PlayCtx.Provider>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="flex items-center gap-2.5 text-2xl font-semibold">
          {"logo" in s && s.logo}
          <span className="border-b-[3px] border-[var(--accent)] pb-0.5">
            {t(s.title)}
          </span>
        </h3>
        <p className="leading-relaxed text-gray-600 dark:text-gray-300">
          {t(s.body)}
        </p>
        <Link
          href={h(`/services/${serviceIn(lang, s.href.split("/").pop()!).slug}`)}
          className="w-fit font-semibold underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent-ink)]"
        >
          {lang === "fr" ? "En savoir plus" : `More about ${s.title.toLowerCase()}`}
        </Link>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {s.includes.map((x) => (
            <li
              key={x}
              className="rounded-full border border-[color-mix(in_srgb,var(--accent)_40%,transparent)] bg-[var(--accent-soft)] px-3 py-1 text-sm text-[var(--accent-ink)]"
            >
              {t(x)}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
};

const Services = () => (
  <ul className="mt-14 grid gap-5 lg:grid-cols-5">
    {services.map((s) => (
      <Card key={s.title} s={s} />
    ))}
  </ul>
);

export default Services;
