"use client";
import { motion } from "framer-motion";
import {
  Calendar,
  CalendarCheck,
  CreditCard,
  UserPlus,
  Check,
  FileText,
  Home,
  MousePointer2,
  Pencil,
  Square,
  Trophy,
  Type,
  User,
} from "lucide-react";
import { useRef } from "react";
import { hand } from "./hand";
import { CountUp, PlayCtx, S, T, usePlays, v } from "./Services";

// "How a project runs" as a storyboard: each step shows the thing the client actually gets at that point.
// The steps play one after another (STEP seconds apart) the first time the section scrolls into view.
// On later visits the frames stay put and only the drawings and content inside them replay.

const STEP = 0.9;
const win =
  "rounded-xl border border-gray-200 bg-white shadow-xl shadow-black/20 dark:border-gray-700 dark:bg-gray-900";
const bar = "rounded-full bg-gray-300 dark:bg-gray-600";
// `again`: replay this piece on later visits
const pop = (d: number, again?: true) =>
  v(
    { opacity: 0, scale: 0.7, y: 8 },
    { opacity: 1, scale: 1, y: 0 },
    S(d, 320, 18),
    again,
  );
const fade = (d: number, again?: true) =>
  v({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, T(d, 0.45), again);

const Url = ({ children }: { children: string }) => (
  <div className="flex items-center gap-2 border-b border-gray-200 px-2.5 py-1.5 dark:border-gray-700">
    <span className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-gray-300 dark:bg-gray-600"
        />
      ))}
    </span>
    <span className="truncate rounded-full bg-gray-100 px-2 py-px text-[9px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">
      {children}
    </span>
  </div>
);

// 1. Talk: a chat with me. Your message, my reply, and the scope + quote document.
const TalkArt = ({ d }: { d: number }) => (
  <motion.div
    variants={fade(d + 0.1)}
    className={`${win} absolute inset-x-4 bottom-4 top-4 flex flex-col overflow-hidden`}
  >
    <div className="flex items-center gap-2 border-b border-gray-200 px-2.5 py-1.5 dark:border-gray-700">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-main text-[9px] font-bold text-white">
        Y
      </span>
      <span className="leading-tight">
        <span className="block text-[9px] font-semibold text-gray-800 dark:text-gray-100">
          Youness
        </span>
        <span className="flex items-center gap-1 text-[8px] text-gray-500 dark:text-gray-400">
          <span className="h-1.5 w-1.5 rounded-full bg-primary-main" /> online
        </span>
      </span>
    </div>
    <div className="flex flex-1 flex-col justify-center gap-1.5 px-2.5">
      <motion.p
        variants={pop(d + 0.3, true)}
        className="max-w-[85%] self-start rounded-xl rounded-bl-sm bg-gray-900 px-2.5 py-1.5 text-[10px] text-white dark:bg-gray-700"
      >
        We want online booking for our club.
      </motion.p>
      <motion.p
        variants={pop(d + 0.65, true)}
        className="max-w-[85%] self-end rounded-xl rounded-br-sm bg-primary-main px-2.5 py-1.5 text-[10px] font-medium text-white"
      >
        Got it. I&apos;ll send a scope and a quote.
      </motion.p>
      <motion.div
        variants={pop(d + 1, true)}
        className="flex items-center gap-2 self-end rounded-xl border border-gray-200 px-2 py-1 dark:border-gray-700"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-red-100 text-red-600 dark:bg-red-500/15 dark:text-red-400">
          <FileText className="h-3 w-3" strokeWidth={2} />
        </span>
        <span className="text-[9px] font-semibold text-gray-800 dark:text-gray-100">
          scope-and-quote.pdf
        </span>
      </motion.div>
    </div>
  </motion.div>
);

// 2. Design: a pen sketches the homepage on a canvas, the brand colour gets picked, the button fills, you approve it.
const sketch = [
  "M 10 10 L 34 10",
  "M 112 10 L 150 10",
  "M 10 27 C 30 24, 50 30, 82 26",
  "M 10 37 C 24 35, 44 39, 66 36",
  "M 98 22 h 52 v 40 h -52 z",
  "M 101 59 L 114 44 L 123 53 L 131 46 L 147 59",
  "M 10 72 h 40 v 12 h -40 z",
  "M 60 72 h 40 v 12 h -40 z",
  "M 110 72 h 40 v 12 h -40 z",
];
const tools = [MousePointer2, Pencil, Square, Type];
const DesignArt = ({ d }: { d: number }) => (
  <>
    <motion.div
      variants={fade(d + 0.1)}
      className={`${win} absolute inset-x-4 bottom-4 top-4 flex overflow-hidden`}
    >
      {/* tool rail, pen selected */}
      <div className="flex w-7 shrink-0 flex-col items-center gap-1.5 border-r border-gray-200 py-2 dark:border-gray-700">
        {tools.map((Icon, i) => (
          <span
            key={i}
            className={`flex h-5 w-5 items-center justify-center rounded-md ${
              i === 1
                ? "bg-primary-main text-white"
                : "text-gray-400 dark:text-gray-500"
            }`}
          >
            <Icon className="h-3 w-3" strokeWidth={2} />
          </span>
        ))}
      </div>
      <div className="relative flex-1">
        <svg
          viewBox="0 0 160 92"
          className="absolute inset-1.5 h-[calc(100%-0.75rem)] w-[calc(100%-0.75rem)] text-gray-800 dark:text-gray-200"
          preserveAspectRatio="none"
        >
          {/* the button: drawn, then filled with the picked colour */}
          <motion.path
            d="M 15 46 h 26 a 5 5 0 0 1 0 10 h -26 a 5 5 0 0 1 0 -10 z"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinejoin="round"
            variants={v(
              { pathLength: 0, fill: "rgba(22,163,74,0)" },
              {
                pathLength: 1,
                fill: [
                  "rgba(22,163,74,0)",
                  "rgba(22,163,74,0)",
                  "rgba(22,163,74,1)",
                ],
              },
              { delay: d + 0.75, duration: 1.6, times: [0, 0.6, 1] },
              true,
            )}
          />
          {sketch.map((p, i) => (
            <motion.path
              key={i}
              d={p}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={v(
                { pathLength: 0 },
                { pathLength: 1 },
                T(d + 0.3 + i * 0.12, 0.35),
                true,
              )}
            />
          ))}
        </svg>
        {/* the pen moves across the canvas as the strokes appear */}
        <motion.span
          variants={v(
            { opacity: 0, left: "20%", top: "15%" },
            {
              opacity: [0, 1, 1, 1, 1, 0],
              left: ["20%", "48%", "72%", "88%", "60%", "88%"],
              top: ["15%", "35%", "40%", "68%", "95%", "95%"],
            },
            { delay: d + 0.3, duration: 1.4, ease: "easeInOut" },
            true,
          )}
          className="absolute -translate-y-full text-gray-900 dark:text-white"
        >
          <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
        </motion.span>
      </div>
    </motion.div>
    {/* colour picker: brand green gets chosen */}
    <motion.div
      variants={pop(d + 1.1)}
      className={`${win} absolute bottom-2 right-2 flex items-center gap-1 px-1.5 py-1`}
    >
      {["#16a34a", "#0ea5e9", "#f97316", "#111827"].map((c, i) => (
        <span
          key={c}
          style={{ backgroundColor: c }}
          className={`h-3 w-3 rounded-full ${
            i === 0
              ? "ring-2 ring-primary-main ring-offset-1 ring-offset-white dark:ring-offset-gray-900"
              : ""
          }`}
        />
      ))}
    </motion.div>
    <motion.span
      variants={pop(d + 1.9)}
      className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-primary-main px-2 py-0.5 text-[9px] font-semibold text-white shadow-lg"
    >
      <Check className="h-2.5 w-2.5" strokeWidth={3} /> Approved
    </motion.span>
  </>
);

// 3. Build: the real website comes together in the browser, and the app on the phone,
// with the preview link there to open the whole time.
const BuildArt = ({ d }: { d: number }) => (
  <>
    {/* website */}
    <motion.div
      variants={fade(d + 0.1)}
      className={`${win} absolute left-4 top-4 w-[68%] overflow-hidden !border-primary-main`}
    >
      <Url>preview.yourclub.ma</Url>
      <div className="flex flex-col gap-2 p-2.5">
        <motion.div
          variants={fade(d + 0.3, true)}
          className="flex items-center justify-between"
        >
          <span className="flex items-center gap-1 text-[8px] font-bold text-gray-800 dark:text-gray-100">
            <span className="h-2 w-2 rounded-full bg-primary-main" /> Padel Club
          </span>
          <span className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className={`${bar} h-1 w-3`} />
            ))}
          </span>
        </motion.div>
        <div className="grid grid-cols-5 items-center gap-2">
          <div className="col-span-3 flex flex-col gap-1">
            <motion.span
              variants={fade(d + 0.5, true)}
              className="text-[10px] font-bold leading-tight text-gray-900 dark:text-white"
            >
              Book your court in seconds
            </motion.span>
            <motion.span
              variants={fade(d + 0.6, true)}
              className={`${bar} h-1 w-11/12`}
            />
            <motion.span
              variants={pop(d + 0.8, true)}
              className="mt-0.5 w-fit rounded-full bg-primary-main px-2 py-0.5 text-[7px] font-bold text-white"
            >
              Book now
            </motion.span>
          </div>
          <motion.div
            variants={pop(d + 0.65, true)}
            className="col-span-2 h-12 overflow-hidden rounded-md bg-primary-main/15"
          >
            <svg
              viewBox="0 0 60 40"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <rect
                x="8"
                y="10"
                width="44"
                height="24"
                rx="2"
                className="fill-primary-main/70"
              />
              <path
                d="M 30 10 V 34 M 8 22 H 52"
                stroke="white"
                strokeWidth="1.2"
              />
            </svg>
          </motion.div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              variants={fade(d + 1 + i * 0.1, true)}
              className="flex flex-col gap-1 rounded-md bg-gray-100 p-1.5 dark:bg-gray-800"
            >
              <span className="h-2 w-2 rounded-full bg-primary-main" />
              <span className={`${bar} h-1 w-full`} />
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
    {/* app */}
    <motion.div
      variants={v(
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0 },
        S(d + 0.45, 260, 22),
      )}
      className="absolute bottom-3 right-3 flex h-[9.75rem] w-[29%] flex-col overflow-hidden rounded-[1rem] border-[3px] border-primary-main bg-white shadow-xl shadow-black/30 dark:bg-gray-900"
    >
      <span className="mx-auto mt-1 h-1 w-6 rounded-full bg-gray-900 dark:bg-gray-700" />
      <div className="flex flex-1 flex-col gap-1.5 p-1.5">
        <motion.span
          variants={fade(d + 0.7, true)}
          className="text-[8px] font-bold text-gray-800 dark:text-gray-100"
        >
          Hi Sara
        </motion.span>
        <motion.div
          variants={pop(d + 0.9, true)}
          className="rounded-md bg-primary-main p-1.5 text-white"
        >
          <span className="block text-[6px] opacity-80">Next booking</span>
          <span className="block whitespace-nowrap text-[7px] font-bold">
            Court 2 · 18:00
          </span>
        </motion.div>
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            variants={fade(d + 1.1 + i * 0.12, true)}
            className="flex items-center gap-1"
          >
            <span className="h-3 w-3 rounded bg-gray-200 dark:bg-gray-700" />
            <span className={`${bar} h-1 flex-1`} />
          </motion.div>
        ))}
      </div>
      <motion.div
        variants={fade(d + 1.3, true)}
        className="flex justify-around border-t border-gray-200 py-1 dark:border-gray-700"
      >
        {[Home, Calendar, User].map((Icon, i) => (
          <Icon
            key={i}
            className={`h-2.5 w-2.5 ${i === 0 ? "text-primary-main" : "text-gray-400"}`}
            strokeWidth={2.5}
          />
        ))}
      </motion.div>
    </motion.div>
  </>
);

// 4. Launch: the site is live, results start coming in, and the monthly goal ring closes.
const results = [
  [CalendarCheck, "New booking", "Court 2 · 18:00"],
  [CreditCard, "Payment", "+490 MAD"],
  [UserPlus, "New member", "Sara joined"],
] as const;
const LaunchArt = ({ d }: { d: number }) => (
  <>
    {/* goal ring */}
    <motion.div
      variants={fade(d + 0.1)}
      className={`${win} absolute bottom-4 left-4 top-4 flex w-[44%] flex-col items-center justify-center gap-1.5 px-2`}
    >
      <span className="flex items-center gap-1 text-[8px] font-semibold text-gray-500 dark:text-gray-400">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-main opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary-main" />
        </span>
        yourclub.ma is live
      </span>
      <div className="relative h-[4.5rem] w-[4.5rem]">
        <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90">
          <circle
            cx="30"
            cy="30"
            r="25"
            fill="none"
            strokeWidth="6"
            className="stroke-gray-200 dark:stroke-gray-700"
          />
          <motion.circle
            cx="30"
            cy="30"
            r="25"
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            className="stroke-primary-main"
            variants={v({ pathLength: 0 }, { pathLength: 1 }, T(d + 0.4, 1.8), true)}
          />
        </svg>
        <motion.span
          variants={v(
            { opacity: 0, scale: 0 },
            { opacity: 1, scale: [0, 1.3, 1] },
            { delay: d + 2.1, duration: 0.5 },
            true,
          )}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Trophy className="h-6 w-6 text-amber-400" strokeWidth={2.25} />
        </motion.span>
      </div>
      <p className="text-center leading-tight">
        <span className="block text-[8px] text-gray-500 dark:text-gray-400">
          Monthly goal
        </span>
        <span className="block text-[11px] font-bold tabular-nums text-gray-900 dark:text-white">
          <CountUp to={50000} delay={d + 0.4} /> MAD
        </span>
      </p>
    </motion.div>
    {/* results landing one after another */}
    <div className="absolute bottom-4 right-4 top-4 flex w-[48%] flex-col justify-center gap-2">
      {results.map(([Icon, title, sub], i) => (
        <motion.div
          key={title}
          variants={v(
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0 },
            S(d + 0.6 + i * 0.4, 300, 22),
            true,
          )}
          className={`${win} flex items-center gap-2 px-2 py-1.5`}
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-main text-white">
            <Icon className="h-3 w-3" strokeWidth={2.25} />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[9px] font-semibold text-gray-800 dark:text-gray-100">
              {title}
            </span>
            <span className="block truncate text-[8px] font-semibold text-primary-dark dark:text-primary-light">
              {sub}
            </span>
          </span>
        </motion.div>
      ))}
    </div>
    {/* confetti when the ring closes */}
    {[
      ["left-[16%]", "#facc15", -25, -45],
      ["left-[24%]", "#16a34a", 0, -60],
      ["left-[32%]", "#fb7185", 20, -50],
      ["left-[40%]", "#38bdf8", 35, -35],
    ].map(([pos, color, x, y], i) => (
      <motion.span
        key={i}
        style={{ backgroundColor: color as string }}
        variants={v(
          { opacity: 0, x: 0, y: 0, scale: 0 },
          {
            opacity: [0, 1, 0],
            x: [0, x as number],
            y: [0, y as number],
            scale: [0, 1, 0.6],
          },
          { delay: d + 2.1 + i * 0.05, duration: 1.1, ease: "easeOut" },
          true,
        )}
        className={`absolute top-1/2 ${pos} h-1.5 w-1.5 rounded-full`}
      />
    ))}
  </>
);

const steps = [
  {
    title: "Talk",
    body: "A short call about your goal and your users. I come back with a written scope and a quote.",
    get: "A written scope and quote",
    Art: TalkArt,
  },
  {
    title: "Design",
    body: "You see the main pages before any code is written, and we adjust them together.",
    get: "Designs you approve first",
    Art: DesignArt,
  },
  {
    title: "Build",
    body: "I build it and share a preview link along the way, so you can click through real pages.",
    get: "A preview link, open any time",
    Art: BuildArt,
  },
  {
    title: "Launch",
    body: "Domain, hosting and analytics set up. I stay available for fixes after launch.",
    get: "Your site live, with support after",
    Art: LaunchArt,
  },
];

const Process = () => {
  const ref = useRef(null);
  const { plays, initial, animate } = usePlays(ref, 0.35);
  return (
    <PlayCtx.Provider value={plays}>
      <motion.ol
        ref={ref}
        initial={initial}
        animate={animate}
        className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12"
      >
        {steps.map(({ title, body, get, Art }, i) => {
          const d = i * STEP;
          return (
            <li key={title} className="relative flex flex-col">
              <p className={`${hand.className} text-2xl text-primary-main`}>
                step {i + 1}
              </p>
              <h3 className="mt-0.5 text-3xl font-bold">{title}</h3>
              <motion.div
                aria-hidden
                variants={v(
                  { opacity: 0, y: 24 },
                  { opacity: 1, y: 0 },
                  T(d, 0.5),
                )}
                className="invert-theme relative -mx-4 mt-4 h-48"
              >
                <Art d={d} />
                {i < steps.length - 1 && (
                  // small hand-drawn arrow in the gap to the next step, desktop only; draws as the next step starts
                  <svg
                    viewBox="0 0 60 40"
                    className="pointer-events-none absolute -right-5 top-1/2 z-10 hidden h-5 w-6 -translate-y-1/2 text-primary-main lg:block"
                  >
                    {[
                      "M 4 30 C 18 8, 40 8, 55 25",
                      "M 43 24 L 55 25 L 54 13",
                    ].map((p, k) => (
                      <motion.path
                        key={k}
                        d={p}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        variants={v(
                          { pathLength: 0, opacity: 0 },
                          { pathLength: 1, opacity: 1 },
                          T(d + STEP - 0.25 + k * 0.2, 0.35),
                        )}
                      />
                    ))}
                  </svg>
                )}
              </motion.div>
              <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-300">
                {body}
              </p>
              <p className="mt-4 flex items-start gap-2 text-sm font-semibold text-primary-dark dark:text-primary-light">
                <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.75} />
                You get: {get}
              </p>
            </li>
          );
        })}
      </motion.ol>
    </PlayCtx.Provider>
  );
};

export default Process;
