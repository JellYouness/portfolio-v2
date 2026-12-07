# Current Site Audit: portfolio-v2 (jellyouness.com) — job-seeker vs. client signals

Scope: local codebase audit of `C:/Users/SBSDF-U26001/Desktop/portfolio-v2`, branch `feat/v3-portfolio` (v3 files untracked, not yet committed). All sources are local file paths. Private contact values (email, phone, WhatsApp number) are noted as present but not reproduced.

## 1. What sections exist on the live v2 page, and what do they say?

### Takeaway
The live v2 page (route `/`) is a classic developer-résumé layout: centered name + typewriter of job titles + "Open PDF Resume" button, four generic adjective cards, a filterable 20-project grid labelled "My Work", a "Tech Stack" logo wall, and a generic contact form. No section is addressed to a buyer; nothing describes services, outcomes, process or proof from clients.

### Cited Findings
- Section order: `<Hero /> <About /> <Projects /> <Techs /> <Contact /> <Footer />`, plus leftover comment "TODO: Add a poppup for the github star" — [app/(v2)/page.tsx](app/(v2)/page.tsx)
- v2 chrome: fixed NavBar + full-screen canvas particle background (`ParticlesComponent`, opacity 50%/30% dark) — [app/(v2)/layout.tsx](app/(v2)/layout.tsx), [utils/Particles.tsx](utils/Particles.tsx)
- Site metadata: title "Youness JELLOULI - Portfolio", description "Youness JELLOULI's portfolio" (no offer, no location, no service keywords) — [app/layout.tsx](app/layout.tsx)
- **Hero**: "Hi, I am" / "Youness JELLOULI" (gradient text) / TypeAnimation cycling "FullStack Developer", "ReactJs/NextJs Developer", "UI/UX Designer" / tagline "a skilled web developer on a mission to turn innovative ideas into engaging online realities." CTAs: "View Projects" and "Open PDF Resume" (links `/Youness-Jellouli.pdf`). Socials: GitHub, LinkedIn, Instagram — [components/Hero.tsx](components/Hero.tsx)
- **About** ("About Me"): four icon cards — "Fast: Fast load times and lag free interaction, my highest priority." / "Responsive: My layouts will work on any device, big or small." / "Intuitive: Strong preference for easy to use, intuitive UX/UI." / "Dynamic: Websites don't have to be static, I love making pages come to life." (Responsive and Intuitive reuse the same lightbulb icon). Portrait, heading "Who's this guy?", body "I'm an avid Front-End Developer deeply passionate about web technologies. I have serious passion for UI effects, animations and creating intuitive, dynamic user experiences." Link: "Let's make something special." Commented-out blocks: "Years of Experience" counter and an Info grid with name/email/date of birth/"(22 Years Old)"/city — [components/About.tsx](components/About.tsx)
- **Projects** ("My Work"): tech-logo filter row ("Filters:") over a 3-column card grid; each card = screenshot, title, body, "Created in: {year}", badges "In Progress" / "Not Public Yet", tech-logo chips, and GitHub / live-site / gallery icon buttons. Empty state: "No projects found for the selected filters." — [components/Projects.tsx](components/Projects.tsx)
- **ProjectGallery / Slider**: Radix dialog with Embla carousel of extra screenshots (used for Tabibi, Stock Manager, PetTracker) — [components/ProjectGallery.tsx](components/ProjectGallery.tsx), [components/Slider.tsx](components/Slider.tsx)
- **Techs** ("Tech Stack"): animated wall of ~20 logos + names (Next Js, React Js, TypeScript, Javascript, Material UI, TailwindCss, Framer Motion, Redux, React Native, Laravel, PHP, MySQL, HTML 5, CSS 3, Bootstrap, Python, Github, Figma, VS Code…); a commented-out "Soon..." block for future skills — [components/Techs.tsx](components/Techs.tsx), [utils/servicesList.ts](utils/servicesList.ts)
- Note: the logo array is literally named `services` in code, i.e. the "services" concept is a list of technologies — [utils/servicesList.ts](utils/servicesList.ts)
- **Contact**: "Let's Get in Touch" / "I enjoy discussing new projects and design challenges. Please share as much info as possible so we can get the most out of our first catch-up." Shows "Living In: Casablanca, MA.", email, phone ("Call:"), socials. Form "Send Me an Email": Your Name / Your Email / Your Message, button "Send", success "Your Message has been sent." Errors only `console.log`'d (no user-facing failure state). EmailJS — [components/Contact.tsx](components/Contact.tsx)
- **Footer**: "© {year} Youness JELLOULI. All rights reserved." only — [components/Footer.tsx](components/Footer.tsx)
- **NavBar**: logo + "Youness JELLOULI", links Home / About / Projects / Skills / Contact ("Experiences" commented out), theme toggle; no CTA button in nav — [components/NavBar.tsx](components/NavBar.tsx)
- Loading state is plain "Loading..." text — [app/(v2)/loading.tsx](app/(v2)/loading.tsx)

### Inferences
- Positioning is inconsistent within the page: Hero says "FullStack Developer… UI/UX Designer", About says "Front-End Developer". A client can't tell what they would be buying.
- The primary secondary-CTA is a résumé PDF, which signals "evaluate me as an employee", not "start a project".
- The About cards are generic claims without proof (no Lighthouse scores, no examples), the kind present on most template portfolios.

### Gaps
- Did not render the site in a browser; visual hierarchy notes come from code only.
- Did not check analytics data (Vercel Analytics is installed) for actual visitor behaviour.

## 2. What is the in-progress v3 work and how far along is it?

### Takeaway
v3 is a substantial, nearly complete client-first redesign ("Zellige" tile world) with two variants: `/v3` (clients) and `/v3-both` (clients + recruiters). It already implements most missing client signals — offer headline, services, process, case studies with need/built/stack, WhatsApp + quote CTAs — but is untracked in git, set to `noindex`, and per its own contract not yet finish-reviewed or documented.

### Cited Findings
- `/v3` metadata: title "Youness Jellouli · Websites, web apps and Shopify stores", description "Full-stack developer in Casablanca. I build websites, web apps and Shopify stores from spec to production.", `robots: { index: false, follow: false } // preview until validated` — [app/v3/page.tsx](app/v3/page.tsx)
- `/v3-both` title "Youness Jellouli · Full-stack developer and Tech Lead", also noindex — [app/v3-both/page.tsx](app/v3-both/page.tsx)
- Section order: clients = Hero → Work → Services → Process → About → MoreWork → Contact; both = Hero → Work → Experience → Skills → Services → MoreWork → Contact — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- Nav has persistent ochre "Get a quote" button; links Work / Services / Process / Contact (clients) — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- Hero (clients): H1 "Websites, web apps and Shopify stores, built from spec to production." Sub: "I'm Youness Jellouli, a full-stack developer and Tech Lead in Casablanca. I design, build and launch the whole product: interface, backend, database and hosting. Freelancing for clients in Morocco and abroad since 2022." CTAs "Get a quote" + "WhatsApp me" (both variant swaps in "Download CV"); right side a 4×4 TileWall with 4 project screenshot tiles — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx), [components/v3/TileWall.tsx](components/v3/TileWall.tsx)
- Work: "Selected work — Real projects, live on the web. What the client needed, what I built, and with what." Five case studies (AVSM, Appart Ali, GUVAE, Wifina, PetTracker) each with "The need" / "What I built" / "Stack" / "Visit {domain}" — [components/v3/content.ts](components/v3/content.ts)
- Services ("What I can build for you"; intro "One developer from the first call to launch day, so nothing gets lost between a designer, an agency and a hosting company."): 1) Websites for businesses and clubs, 2) Web apps and SaaS, 3) Shopify stores, 4) Care and improvements — each with "includes" chips (e.g. "Admin / CMS", "SEO basics", "Payments", "Monthly upkeep") — [components/v3/content.ts](components/v3/content.ts)
- Process ("How a project runs"): Talk ("…I come back with a written scope and a quote.") → Design ("You see the main pages before any code is written…") → Build ("…share a preview link along the way…") → Launch ("…I stay available for fixes after launch.") — [components/v3/content.ts](components/v3/content.ts)
- About ("Who builds it"): Tech Lead at SBS Data Factory, CyberScale, freelance since 2022; "Your project gets the same engineering habits: clean code, tests where they matter, and a site you can keep running after I hand it over." — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- More work list: IBC, Zen Hotel, Oussama Idrissi portfolio, Invoicr, Travel Flow, Tabibi — [components/v3/content.ts](components/v3/content.ts)
- Contact: "Tell me about your project." / "A few lines are enough: what you need, who it is for, and when you would like it live. I'll come back with questions or a quote." Rows for WhatsApp, Email, LinkedIn; form fields "Your name", "Email", "Your project" (placeholder "What do you need built, and by when?"), with real error state ("The message did not send. Try again, or write to me on WhatsApp or by email.") — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx), [components/v3/ContactForm.tsx](components/v3/ContactForm.tsx)
- Design direction contract: "THESIS: Craft at the tile, engineering at the wall… Refuses the centred name, typewriter and row-of-equal-cards developer portfolio." Palette glaze #f4efe6, grout lines, cobalt #0f2f4a, emerald #1f7a5c (CSS uses #1f6b52), ochre #d8a23a as single action colour; Archivo with width axis; square corners, no shadows; signature interaction = tiles "laid" on load — [.impeccable/surfaces/app-v3-page-tsx.md](.impeccable/surfaces/app-v3-page-tsx.md), [components/v3/zellige.css](components/v3/zellige.css)
- Completion status per contract: "FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md…" — no DESIGN.md exists in repo; `.impeccable/review/` contains only `.gitignore` — [.impeccable/surfaces/app-v3-page-tsx.md](.impeccable/surfaces/app-v3-page-tsx.md)
- GUVAE has no screenshot; rendered as a coloured tile placeholder ("GUVAE has no screenshot yet: the panel is set as tiles instead of faking one.") — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- Motion in v3 is CSS only (tile-set keyframe gated by `prefers-reduced-motion: no-preference`, hover transitions); no framer-motion, no dark mode/theme toggle in v3 — [components/v3/zellige.css](components/v3/zellige.css)

### Inferences
- v3 already answers most of the "client signal" checklist; the remaining work is proof (testimonials, outcomes, screenshots for GUVAE), finish review, and swapping it in as the root route.
- The "playful" dimension in v3 comes from the Moroccan zellige tile metaphor + tile-laying animation, which fits "playful-but-not-too-playful" and gives a local identity (Casablanca).
- v3 has no "UI/UX skill" showcase beyond the site itself; case studies describe engineering, not design decisions.

### Gaps
- Whether v3 builds cleanly / passes lint was not tested (read-only audit).
- `.impeccable/questions` holds design-direction deal state (dealt options e.g. "signals-instruments-seven-segment-alarm-clock", "light-shadow-caustics-indoor-weather-sun"); unclear which were rejected and why.

## 3. Positioning info from PRODUCT.md, .impeccable, linkedin-update.md, cv/

### Takeaway
The owner's own planning docs already define a clear freelance positioning: full-stack, spec-to-production, websites / web apps / Shopify for small businesses, clubs, hotels, independent pros and founders, Morocco + France. They also define hard constraints: SBS client work (incl. ValetPass, oDoc) is confidential, and testimonials, prices and metrics do not exist and must not be fabricated.

### Cited Findings
- Primary audience (/v3): "freelance clients, meaning small businesses, clubs, hotels, independent professionals and founders who need a website, a web app/SaaS or a Shopify store. They arrive from LinkedIn, a referral or a search, and decide within a minute whether to reach out." — [PRODUCT.md](PRODUCT.md)
- Success = "a qualified visitor contacts him by email, WhatsApp or the contact form, or a recruiter opens his LinkedIn or CV." — [PRODUCT.md](PRODUCT.md)
- Positioning: "takes products from spec to production (architecture, backend, frontend, CI/CD, and working with the client directly). He is a Tech Lead at SBS Data Factory and has freelanced since 2022 for Moroccan and French clients." Stack: TypeScript, Next.js, React, NestJS, Laravel, PostgreSQL, Supabase — [PRODUCT.md](PRODUCT.md)
- Confidentiality: "never show SBS Data Factory projects or clients (ValetPass, oDoc, SeeDee/New Komers, Specifai)" — [PRODUCT.md](PRODUCT.md)
- "Absent, must not be fabricated: testimonials, client logos used with permission, prices, metrics such as users, revenue or performance numbers." — [PRODUCT.md](PRODUCT.md)
- Principles: "Show the work before talking about yourself." / "Every project states the problem, what was built and the stack; no claims without proof." / "One obvious way to get in touch, everywhere." / "Senior, calm confidence. No hype words, no typewriter of job titles." — [PRODUCT.md](PRODUCT.md)
- Language: English now, French planned — [PRODUCT.md](PRODUCT.md)
- Evidence on hand: UM6P HPC-AI hackathon (Toubkal supercomputer); GUVAE live Shopify store, no screenshot — [PRODUCT.md](PRODUCT.md)
- LinkedIn plan is recruiter-oriented: headline "Tech Lead & Full-Stack Developer at SBS Data Factory | TypeScript · Next.js · … | SaaS platforms from spec to production"; About ends "Open to Full-Stack Developer and Tech Lead roles, remote or in Casablanca."; settings "Open to Work, visible to recruiters only" — [linkedin-update.md](linkedin-update.md)
- LinkedIn freelance entry lists additional client work not on either site version: "Shopify theme for a perfume brand: custom sections and templates, plus a redesign", "a portfolio with its own admin CMS (Next.js + Supabase)", "Agency website" — [linkedin-update.md](linkedin-update.md)
- Hackathon post noted at "5,000 impressions" (only quantitative social-proof number found in the repo) — [linkedin-update.md](linkedin-update.md)
- CV (tailored for a job application to UltaHost) summary: "Tech Lead and Full-Stack JavaScript Developer with 3+ years… AI-native workflow: Claude Code, Cursor and Copilot every day… Master's in Intelligent Systems Engineering." CBI line: "Supported pre-sales and Microsoft cloud offers for 100+ client accounts" — [cv/Youness-Jellouli-UltaHost.html](cv/Youness-Jellouli-UltaHost.html)
- `ultahost-application.md` is a job application (Full-Stack JavaScript Developer, Morocco remote-first, full-time) — [ultahost-application.md](ultahost-application.md)
- Contact data: email and phone are present in v2 About (commented), v2 Contact (visible), v3 content.ts and CV; PRODUCT.md states both "already public".

### Inferences
- The owner is simultaneously job-hunting (LinkedIn Open to Work, UltaHost application) and pivoting the site to freelance; v3-both exists to serve both, which risks diluting the client message if it becomes the default.
- The CV's "Master's in Intelligent Systems Engineering" and hackathon are credibility assets that v3 currently does not use for clients.

### Gaps
- No pricing, rate range, availability, or turnaround info exists anywhere in the repo.
- No written testimonials or client quotes exist in any file.

## 4. Job-seeker signals vs. missing client signals

### Takeaway
v2 is dense with job-seeker signals (résumé CTA, typewriter titles, tech logo wall, school/practice projects, "passionate" copy) and has almost none of the client signals. v3 fixes most structure-level gaps; the gaps that remain in both are social proof, outcomes, and pricing/availability cues.

### Cited Findings — job-seeker signals in live v2
- "Open PDF Resume" as one of only two hero CTAs — [components/Hero.tsx](components/Hero.tsx)
- Typewriter of job titles ("FullStack Developer", "ReactJs/NextJs Developer", "UI/UX Designer") — [components/Hero.tsx](components/Hero.tsx); explicitly banned in PRODUCT.md principle 4 — [PRODUCT.md](PRODUCT.md)
- Generic passion copy: "a skilled web developer on a mission to turn innovative ideas into engaging online realities"; "I'm an avid Front-End Developer deeply passionate about web technologies. I have serious passion for UI effects, animations…" — [components/Hero.tsx](components/Hero.tsx), [components/About.tsx](components/About.tsx)
- "Tech Stack" logo wall section with nav label "Skills", including tooling like "VS Code", "Github", "HTML 5", "CSS 3" — [components/Techs.tsx](components/Techs.tsx), [utils/servicesList.ts](utils/servicesList.ts)
- Project filter by technology logos (recruiter use case: "show me React projects") — [components/Projects.tsx](components/Projects.tsx)
- Student/practice projects in the main grid: "Tabibi… presented as a final university studies project", "Creon AI… clone of the website[creon.ai]", "SMS… It's a work in progress.", "OPTIM'STOCK… Company stock management web application.", two self-portfolio entries ("Personal Portfolio v1 (Old)") — [utils/projectsList.ts](utils/projectsList.ts)
- Self-portfolio descriptions written as résumé bullets: "In my portfolio, I've demonstrated expertise in ReactJs, Material UI, and solving complex challenges." — [utils/projectsList.ts](utils/projectsList.ts)
- Personal social links incl. Instagram in hero; GitHub icons on project cards — [components/Hero.tsx](components/Hero.tsx)
- Instagram personal handle and particle background are "portfolio template" tropes (inference).
- Commented-out age/DOB and "Years of Experience" counters show the résumé-page lineage — [components/About.tsx](components/About.tsx)

### Cited Findings — client signals missing in v2 (status in v3)
- Services/offers: none in v2 (the `services` array is tech logos). v3 has 4 services with "includes" — [utils/servicesList.ts](utils/servicesList.ts), [components/v3/content.ts](components/v3/content.ts)
- Clear offer headline: none in v2 (name + titles). v3: "Websites, web apps and Shopify stores, built from spec to production." — [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- Primary CTA: v2 has no "start a project/quote" CTA; nav has no CTA. v3 has "Get a quote" in nav + hero, "Tell me what you need", WhatsApp deep link with prefilled "Hi Youness, I'd like to talk about a project." — [components/v3/content.ts](components/v3/content.ts)
- Process: absent in v2; v3 has 4-step Talk/Design/Build/Launch — [components/v3/content.ts](components/v3/content.ts)
- Case studies: v2 cards are 1–2 sentence feature lists; v3 has need/built/stack for 5 projects — [utils/projectsList.ts](utils/projectsList.ts), [components/v3/content.ts](components/v3/content.ts)
- Business outcomes / results metrics: absent in both; PRODUCT.md confirms none exist to show — [PRODUCT.md](PRODUCT.md)
- Testimonials / client quotes / client logos: absent in both; none exist — [PRODUCT.md](PRODUCT.md)
- Pricing or starting-from ranges: absent in both — [PRODUCT.md](PRODUCT.md)
- Booking link (Calendly/Cal.com etc.): absent in both (process mentions "a short call" but no scheduler) — [components/v3/content.ts](components/v3/content.ts)
- Response time / availability statement: absent in both; v3 success message only says "Thanks. I will reply by email." — [components/v3/ContactForm.tsx](components/v3/ContactForm.tsx)
- Location as trust/service-area signal: v2 shows "Living In: Casablanca, MA." only in contact; v3 puts Casablanca in hero/footer and "Morocco and abroad" — [components/Contact.tsx](components/Contact.tsx), [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- French language version: absent (planned) although many clients are Moroccan/French — [PRODUCT.md](PRODUCT.md)
- SEO metadata targeting service keywords: v2 none; v3 has it but is noindex — [app/layout.tsx](app/layout.tsx), [app/v3/page.tsx](app/v3/page.tsx)

### Inferences
- The single biggest v2 → client shift is replacing "Open PDF Resume" + typewriter with an offer headline + quote CTA, which v3 already does.
- Remaining trust gap is social proof: with no testimonials/metrics allowed to be invented, the owner would need to collect real quotes (e.g. AVSM, Appart Ali, Oussama Idrissi, GUVAE clients) to close it.

### Gaps
- Unknown whether any past clients would provide testimonials or permission to cite results.

## 5. Project list and data per project

### Takeaway
v2 lists 20 projects; all have a screenshot, title, short body, tech chips and year; most have a live link. None describe a business outcome. Critically, v2 shows ValetPass (first card) and oDoc, which PRODUCT.md and linkedin-update.md mark as confidential SBS Data Factory work.

### Cited Findings (v2 `utils/projectsList.ts`, in display order)
| # | Title | Live link | GitHub | Gallery | Year / flags | Outcome stated? |
|---|---|---|---|---|---|---|
| 1 | ValetPass - Digital Valet for Hotels & Venues | valetpass.ma | no | no | 2026 | No (feature/pitch copy: "replaces paper tickets with Apple Wallet and Google Wallet passes… built for palaces, riads, and exceptional venues") |
| 2 | Video Editor & Motion Designer Portfolio (Oussama Idrissi) | idrissioussama.com | no | no | 2026 | No ("simple outstanding portfolio") |
| 3 | AVSM Volleyball Club 🏐 | avsm.ma | no | no | 2025 | No |
| 4 | Invoicr SaaS | invoicrapp.com | no | no | 2025, In Progress | No |
| 5 | oDoc - Medical Practice Management Platform 🏥 | odoc.ma | no | no | 2025, In Progress | No |
| 6 | Wifina - Loan Calculator & Pre-Approval | wifina.be | no | no | 2024-2025 | No |
| 7 | Appart Ali - Real Estate Platform with AI Assistant | appartali.com | no | no | 2025 | No |
| 8 | Zen Hotel - Hotel Booking & Presentation | zen-hotel.vercel.app | no | no | 2025 | No |
| 9 | IBC - Skills Anticipation Tool | besoins-competences.fr | no | no | 2024-2025, Not Public Yet | No |
| 10 | PetTracker Pro (mobile) | none | no | yes (mobile) | 2025 | No |
| 11 | Travel Flow - TSP Solver | vercel app | yes | no | 2024 | No |
| 12 | EduConnect - Landing Page | subdomain | commented | no | 2024 | No |
| 13 | Creon AI - NFT Landing Page ("clone") | subdomain | yes | no | 2024 | No |
| 14 | Tabibi (university final project) | none | yes | yes | 2023 | No |
| 15 | Personal Portfolio v2 | jellyouness.com | commented | no | 2024-2025 | No |
| 16 | Personal Portfolio v1 (Old) | v1 subdomain | yes | no | 2023 | No |
| 17 | OPTIM'STOCK - Stock Manager | none | yes | yes | 2022 | No |
| 18 | Digital Mind Agency - Static Website | github.io | commented | no | 2022 | No |
| 19 | SMS - School Management System ("work in progress") | ihei.vercel.app | commented | no | 2024 | No |
| 20 | PCC Membership management (body in French) | none | yes | no | 2021 | No |
— [utils/projectsList.ts](utils/projectsList.ts)
- ValetPass was added in the latest commit "Add ValetPass.ma to portfolio projects (#4)" (git log), contradicting "Confidential: never show SBS Data Factory projects or clients (ValetPass, oDoc…)" — [PRODUCT.md](PRODUCT.md), [linkedin-update.md](linkedin-update.md) ("ValetPass and oDoc (SBS, confidential)")
- Copy quality issues: lowercase sentence starts ("fully digital platform…"), "using Guesty API. and also have an AI assistant", "clone of the website[creon.ai]", PCC body in French ("Gestion des membres et les abonnements…") — [utils/projectsList.ts](utils/projectsList.ts)
- v3 case studies are richer and omit SBS work; they add GUVAE (Shopify, 2026, no screenshot) and richer stacks (e.g. AVSM: Drizzle, Neon Postgres, S3, Resend; Appart Ali: Stripe, Redis, OpenAI, NextAuth). Wifina noted "Built at CyberScale", PetTracker "Side project" — [components/v3/content.ts](components/v3/content.ts)
- Screenshots on disk: appart-ali, avsm, creon, digitalmind, educonnect, ibc, idr, invoicr, istech (unused in list), odoc, pcc, pet-tracker, portfolio-v1/v2, sms, stockmanager, tabibi, travel-flow, valetpass, wifina, zen-hotel; no guvae — `public/images/projects/`

### Inferences
- No project anywhere states a result (time saved, bookings, traffic, launches); even v3's "need" lines describe intent, not impact. Because metrics may not be fabricated, outcomes would have to come from asking clients.
- Mixing 8+ student/practice/self projects with real client sites in an equal-card grid dilutes the client work; v3's "Selected work" + "More work" split addresses this.
- Shipping v2 as-is keeps the confidentiality conflict live on jellyouness.com.

### Gaps
- Whether ValetPass was deliberately allowed by the owner after PRODUCT.md was written is unknown (commit order vs. doc date not checked).

## 6. Visual / UX notes and dependencies

### Takeaway
v2 is a green-accent (#16a34a), Gabarito-font, dark/light-toggle site with framer-motion entrance animations, a typewriter and a particle canvas — a common 2023-era dev-portfolio look. v3 drops all of that for a light-only, Archivo-width-axis, tile/grout system with CSS-only motion.

### Cited Findings
- Font: Gabarito (Google) site-wide via root layout; v3 overrides with Archivo (`axes: ["wdth"]`) scoped to `.zl` — [app/layout.tsx](app/layout.tsx), [components/v3/ZelligePage.tsx](components/v3/ZelligePage.tsx)
- v2 colours: primary light #4ade80 / main #16a34a / dark #166534; gradient text `linear-gradient(181deg, #16a34a, #a4d0b4)`; rounded-full pill buttons `.btn` / `.btn-bordered`; shadcn HSL tokens — [tailwind.config.ts](tailwind.config.ts), [app/globals.css](app/globals.css)
- Theme toggle: next-themes `ThemeProvider attribute="class"` + MUI DarkMode/LightMode icon button in nav — [app/layout.tsx](app/layout.tsx), [components/ThemeButton.tsx](components/ThemeButton.tsx)
- v2 motion: framer-motion (hero scale-in, staggered nav, SlideUp wrapper, card stagger), react-type-animation typewriter, custom canvas particle network, hover `scale-110` on icons/cards — [components/Hero.tsx](components/Hero.tsx), [components/Projects.tsx](components/Projects.tsx), [utils/Particles.tsx](utils/Particles.tsx)
- No `prefers-reduced-motion` handling found in v2 components (v3 gates its tile animation on it) — [components/v3/zellige.css](components/v3/zellige.css)
- Dependencies of note: next 14.2.1, react 18, framer-motion ^11.1.1, next-themes ^0.3.0, react-type-animation, @fullpage/react-fullpage (no usage observed in audited files), MUI icons + @emotion (icon-only usage), lucide-react, Radix dialog/tooltip/slot, embla-carousel-react, react-hook-form + zod, @emailjs/browser, @vercel/analytics, @vercel/speed-insights, tailwind 3.4 + tailwindcss-animate — [package.json](package.json)
- Two icon libraries loaded (MUI icons via Emotion and lucide-react) — [package.json](package.json)
- EmailJS service/template IDs and public key are hard-coded in both v2 and v3 forms (public key by design for EmailJS) — [components/Contact.tsx](components/Contact.tsx), [components/v3/ContactForm.tsx](components/v3/ContactForm.tsx)
- OG image `/og-image.webp` set only via raw meta tag; favicon link commented out — [app/layout.tsx](app/layout.tsx)

### Inferences
- UI/UX skill is currently claimed ("UI/UX Designer" typewriter, "Intuitive" card) rather than demonstrated; v3's distinctive art direction is the stronger demonstration.
- Pulling MUI + Emotion just for icons, plus a particle canvas, likely weighs on the "Fast… my highest priority" claim (not measured).

### Gaps
- No Lighthouse/performance measurement was run.
- `@fullpage/react-fullpage` usage not exhaustively searched across all files.
