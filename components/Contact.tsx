"use client";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowRight, Clock, Loader2, Mail, RotateCcw } from "lucide-react";
import { siWhatsapp } from "simple-icons";
import { GitHub, Instagram, LinkedIn } from "@mui/icons-material";
import Link from "next/link";
import { Stroke } from "./Doodle";
import { hand } from "./hand";
import { useT } from "./LangProvider";

const EMAIL = "younessjellouli12@gmail.com";
const whatsapp = (greeting: string) => `https://wa.me/212627594239?text=${encodeURIComponent(greeting)}`;

const projectTypes = [
  "Website",
  "Web app / SaaS",
  "Shopify store",
  "Care & improvements",
  "Other",
] as const;
// TODO(Youness): check these ranges match the projects you take.
const budgets = [
  "Under 5k MAD (~€450)",
  "5k–15k MAD (~€450–1,400)",
  "15k–40k MAD (~€1,400–3,700)",
  "40k+ MAD (€3,700+)",
  "Not sure yet",
] as const;

const socials = [
  { label: "GitHub", link: "https://github.com/JellYouness", icon: <GitHub /> },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/youness-jellouli/",
    icon: <LinkedIn />,
  },
  {
    label: "Instagram",
    link: "https://www.instagram.com/yns_jell/",
    icon: <Instagram />,
  },
];

// Option values stay English (they go in the email to me); only what the visitor reads is translated.
const makeSchema = (t: (s: string) => string) =>
  z.object({
  name: z.string().trim().min(2, t("Tell me your name.")).max(50),
  email: z.string().trim().email(t("That email doesn't look right.")),
  phone: z
    .string()
    .trim()
    .regex(/^$|^\+?[\d\s().-]{6,20}$/, t("That number doesn't look right.")),
  projectType: z.enum(projectTypes, {
    error: t("Pick the closest one."),
  }),
  budget: z.enum(budgets),
  message: z
    .string()
    .trim()
    .min(10, t("A sentence or two about the idea is enough.")),
  });
type FormValues = z.infer<ReturnType<typeof makeSchema>>;

const field =
  "w-full rounded-xl border border-primary-main/30 bg-white px-3.5 py-2.5 text-base text-gray-900 sm:text-sm placeholder:text-gray-500 transition-colors focus:border-primary-main focus:outline-none focus:ring-2 focus:ring-primary-main/30 dark:border-primary-main/30 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-400";
const chip =
  // styles the <span> after the hidden radio (peer-checked), so selection works the same in light and dark
  "block rounded-full border border-primary-main/30 bg-white/60 px-3.5 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:border-primary-main peer-checked:border-primary-main peer-checked:bg-primary-main peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary-main/40 dark:bg-transparent dark:text-gray-200 dark:peer-checked:bg-primary-main dark:peer-checked:text-white";

const Err = ({ msg }: { msg?: string }) =>
  msg ? <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{msg}</p> : null;

const Chips = <K extends "projectType" | "budget">({
  name,
  legend,
  options,
  register,
  error,
}: {
  name: K;
  legend: string;
  options: readonly string[];
  register: ReturnType<typeof useForm<FormValues>>["register"];
  error?: string;
}) => {
  const { t } = useT();
  return (
  <fieldset>
    <legend className="mb-1.5 text-sm font-medium">{legend}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className="cursor-pointer select-none">
          <input type="radio" value={o} {...register(name)} className="peer sr-only" />
          <span className={chip}>{t(o)}</span>
        </label>
      ))}
    </div>
    <Err msg={error} />
  </fieldset>
  );
};

const Contact = () => {
  const { t, lang } = useT();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2, once: true });
  const reduce = useReducedMotion();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(makeSchema(t)),
    defaultValues: { name: "", email: "", phone: "", message: "", budget: "Not sure yet" },
  });

  const send = async (d: FormValues) => {
    setStatus("sending");
    try {
      await emailjs.send(
        "service_0uvn7ai",
        "template_e0dowwb",
        {
          name: d.name,
          email: d.email,
          phone: d.phone || "-",
          project_type: d.projectType,
          budget: d.budget,
          // Phone, type and budget are also folded into `message`, so they arrive even if the template only prints {{message}}.
          message: `Phone: ${d.phone || "-"}\nProject type: ${d.projectType}\nBudget: ${d.budget}\nSite language: ${lang}\n\n${d.message}`,
        },
        { publicKey: "dKYNURZMld6SibCCd" },
      );
      setStatus("sent");
      reset();
    } catch {
      setStatus("error"); // form values are kept so the visitor can retry as is
    }
  };

  return (
    <section id="Contact" className="overflow-hidden px-6 py-24">
      <motion.div
        ref={ref}
        initial={reduce ? false : { opacity: 0, y: 32 }}
        animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-6xl"
      >
        <h2 className="text-center text-4xl font-semibold [text-wrap:balance] sm:text-5xl">
          <span className="border-b-4 border-primary-main">{t("Tell me your idea")}</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-center text-lg text-gray-600 dark:text-gray-300">
          {t("Rough is fine. Tell me what you want to build, and I'll tell you how I'd approach it.")}
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* form */}
          <div className="relative rounded-3xl border-2 border-primary-main/40 bg-green-50 p-6 shadow-[0_28px_56px_-32px_#16a34a] dark:border-primary-main/50 dark:bg-[#132a22] pt-10 sm:p-7 sm:pt-10 lg:col-span-3">
            {/* badge pinned to the card's top edge, half on, half off (same style as the Projects badges) */}
            <span
              className={`${hand.className} absolute -top-5 right-5 inline-flex -rotate-3 items-center gap-2 rounded-full bg-primary-main px-4 py-1.5 text-xl leading-none text-white shadow-lg shadow-black/25 sm:right-7 sm:px-5 sm:text-2xl`}
            >
              <Clock className="h-5 w-5" strokeWidth={2.25} /> {t("Get a reply within 24 hours")}
            </span>
            {status === "sent" ? (
              <div role="status" className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                <svg viewBox="0 0 80 80" aria-hidden className="h-20 w-20 text-primary-main">
                  <Stroke d="M 40 8 C 18 8, 8 24, 9 42 C 10 62, 28 73, 44 71 C 64 69, 73 52, 71 36 C 69 20, 56 9, 36 11" />
                  <Stroke d="M 25 41 L 36 52 L 56 29" delay={0.5} width={4} />
                </svg>
                <p className={`${hand.className} mt-4 -rotate-2 text-5xl font-bold`}>
                  {t("Got it, talk soon!")}
                </p>
                <p className="mt-3 max-w-sm text-gray-600 dark:text-gray-300">
                  {t("Your idea is in my inbox. I'll answer within 24 hours, at the email you gave me.")}
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="btn-bordered mt-8">
                  {t("Send another idea")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(send)} noValidate className="flex flex-col gap-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">{t("Your name")}</label>
                    <input id="c-name" autoComplete="name" {...register("name")} aria-invalid={!!errors.name} className={field} />
                    <Err msg={errors.name?.message} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">{t("Your email")}</label>
                    <input id="c-email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} className={field} />
                    <Err msg={errors.email?.message} />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-sm font-medium">
                      {t("Phone")} <span className="font-normal text-gray-500 dark:text-gray-400">{t("(optional)")}</span>
                    </label>
                    <input id="c-phone" type="tel" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} className={field} />
                    <Err msg={errors.phone?.message} />
                  </div>
                </div>

                <Chips name="projectType" legend={t("What do you need?")} options={projectTypes} register={register} error={errors.projectType?.message} />
                <Chips name="budget" legend={t("Budget")} options={budgets} register={register} error={errors.budget?.message} />

                <div>
                  <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium">{t("The idea")}</label>
                  <textarea
                    id="c-message"
                    rows={4}
                    {...register("message")}
                    aria-invalid={!!errors.message}
                    placeholder={t("What it is, who it's for, and anything you already have (a site, a design, a deadline).")}
                    className={`${field} resize-y`}
                  />
                  <Err msg={errors.message?.message} />
                </div>

                {status === "error" && (
                  <div role="alert" className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200 sm:flex-row sm:items-center">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p className="flex-1 text-sm">
                      {t("Your message didn't send. Your text is still here: try again, or reach me on WhatsApp or by email.")}
                    </p>
                    <button type="submit" className="inline-flex items-center gap-1.5 self-start rounded-full border border-current px-3 py-1.5 text-sm font-semibold sm:self-auto">
                      <RotateCcw className="h-4 w-4" /> {t("Try again")}
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn inline-flex items-center justify-center gap-2 font-semibold disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> {t("Sending…")}
                    </>
                  ) : (
                    <>
                      {t("Send my idea")} <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
                </div>
              </form>
            )}
          </div>

          {/* direct contact */}
          <div className="flex flex-col items-center justify-center gap-8 text-center lg:col-span-2">
            <div className="relative w-full">
              <span aria-hidden className={`${hand.className} mb-1 flex items-end justify-center gap-1 text-2xl text-gray-600 dark:text-gray-300`}>
                <span className="-rotate-3">{t("rather just chat?")}</span>
                <svg viewBox="0 0 60 40" className="h-8 w-12 text-primary-main">
                  <Stroke d="M 4 8 C 22 4, 40 14, 46 34" width={2.5} />
                  <Stroke d="M 36 28 L 46 34 L 51 23" delay={0.3} width={2.5} />
                </svg>
              </span>
              <a
                href={whatsapp(t("Hi Youness, I have an idea for a project: "))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn inline-flex items-center gap-2.5 px-5 py-2.5 font-semibold"
              >
                <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 fill-current">
                  <path d={siWhatsapp.path} />
                </svg>
                {t("Message me on WhatsApp")}
              </a>
              <p className="mt-2 text-center text-sm tabular-nums text-gray-600 dark:text-gray-400">
                +212 627 594 239
              </p>
            </div>

            <div>
              <p className="mb-2 font-medium">{t("Or email me")}</p>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 break-all text-lg text-gray-900 underline decoration-primary-main decoration-2 underline-offset-4 hover:text-primary-main dark:text-white"
              >
                <Mail className="h-5 w-5 shrink-0 text-primary-main" />
                {EMAIL}
              </a>
            </div>

            <p className="w-full border-t border-gray-200 pt-6 text-gray-600 dark:border-gray-700 dark:text-gray-300">
              {t("Based in Casablanca, working with clients in Morocco and around the world.")}
            </p>

            <div className="flex gap-4 text-gray-600 dark:text-gray-300">
              {socials.map((s) => (
                <Link key={s.label} href={s.link} target="_blank" aria-label={s.label} className="transition-colors hover:text-primary-main">
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
export default Contact;
