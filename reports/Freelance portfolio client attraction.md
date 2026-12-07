# Ship v3, cut the résumé, collect proof

The live v2 site at jellyouness.com reads as a job application. Its hero is a typewriter of job titles next to an "Open PDF Resume" button. It has a tech-logo wall, a technology filter, and a 20-card grid where real client sites sit beside university and practice projects. Nothing on the page tells a business owner what they can buy, how a project runs, or why to trust him. The in-progress v3 ("Zellige", at `/v3`) already fixes most of this. It has an offer headline, four services, a four-step process, need/built/stack case studies, and a persistent "Get a quote" plus WhatsApp CTA. **The main recommendation is to finish v3 and make it the root route, then close the one gap neither version can fill from code: real, verifiable client proof.** Evidence on SMB buyers points the same way. **71% prioritise reviews and portfolio, 64% are suspicious of a provider with no reviews, and no interviewee chose on low price** ([GoDaddy Pro](https://www.godaddy.com/resources/news/what-clients-want)). So the remaining work is mostly content he has to gather himself: testimonials, outcomes, prices and availability. More design will not cover it. **Urgent and separate: the live site exposes confidential work. ValetPass is the first project card and oDoc is the fifth, yet PRODUCT.md says SBS Data Factory projects "ValetPass, oDoc…" must never be shown** ([PRODUCT.md](../PRODUCT.md), [utils/projectsList.ts](../utils/projectsList.ts)). Fix this before any other change.

> **CONFIDENTIALITY CONFLICT: ACT FIRST.** The live v2 project list ([utils/projectsList.ts](../utils/projectsList.ts)) shows **ValetPass** (card #1, link to valetpass.ma, added in the latest commit "Add ValetPass.ma to portfolio projects (#4)") and **oDoc** (card #5, link to odoc.ma, with screenshots in `public/images/projects/`). PRODUCT.md lists both as SBS Data Factory work that must never appear, and linkedin-update.md calls them "(SBS, confidential)" ([PRODUCT.md](../PRODUCT.md), [linkedin-update.md](../linkedin-update.md)). v3 already leaves them out. Two outcomes are possible. If the owner never got written employer clearance, remove both entries and their images from v2 and redeploy now, whatever happens to v3. If he did get clearance after PRODUCT.md was written, update PRODUCT.md so the docs stop contradicting the site. The audit could not tell which order events happened in. Also confirm whether **Wifina**, labelled "Built at CyberScale" in v3, may be shown. PRODUCT.md is silent on former-employer work ([components/v3/content.ts](../components/v3/content.ts)).

## v2 sends seven job-seeker signals and almost no buyer signals

Recruiters and clients ask different questions, so they need different pages. A recruiter asks "can this person code?" and looks for a stack, a CV and code. A client asks "can this person solve my business problem safely, and what happens when I write?" They want services, case studies told as challenge, solution and result, and a clear next step ([Webflow](https://webflow.com/blog/freelance-portfolio)). Stanford's credibility guidelines warn that **showcasing technical features at the expense of user needs lowers credibility** ([Stanford](https://credibility.stanford.edu/guidelines)). Jonathan Stark, quoting Erik Dietrich, puts it more bluntly: "nobody but you cares what party tricks you know" ([Jonathan Stark](https://jonathanstark.com/daily/20200130-1501-specialization-diagram-update)).

Measured against that, v2 is a recruiter page. **The hero has two CTAs, and one of them is a PDF résumé.** The headline is a TypeAnimation cycling "FullStack Developer / ReactJs/NextJs Developer / UI/UX Designer", while the About section calls him a "Front-End Developer". A buyer cannot tell what they would be paying for ([components/Hero.tsx](../components/Hero.tsx), [components/About.tsx](../components/About.tsx)). The owner's own PRODUCT.md bans exactly this ("no typewriter of job titles") ([PRODUCT.md](../PRODUCT.md)). Other résumé leftovers:

- The About cards make unsupported claims: Fast, Responsive, Intuitive, Dynamic.
- "Passionate" copy fills the hero and About.
- The code still holds commented-out age and "Years of Experience" counters.
- The tech array behind the "Skills" logo wall is literally named `services`, which shows how the old site defined what it offered ([utils/servicesList.ts](../utils/servicesList.ts)).
- The project grid includes a university final project (Tabibi), a self-described "clone" (Creon AI), a "work in progress" (SMS), two copies of his own portfolio, and a French-language card from 2021.
- The descriptions read like résumé bullets ("I've demonstrated expertise in ReactJs") and have copy errors such as lowercase sentence starts and "using Guesty API. and also have" ([utils/projectsList.ts](../utils/projectsList.ts)).

Typos matter more on a developer's site than elsewhere, because the site is the work sample. In NN/g testing, a single typo changed a participant's view of a service business, and Stanford lists "avoid errors of all types" among its core guidelines ([NN/g](https://nngroup.com/articles/trustworthy-design/), [Stanford](https://credibility.stanford.edu/guidelines)).

The missing client signals are the bigger problem. v2 has none of these:

- an offer headline
- a services list
- a process
- a quote or project CTA in the nav
- a price signal
- a response-time promise
- testimonials

Its contact form only logs failures to the console, so a visitor whose message fails never finds out ([components/Contact.tsx](../components/Contact.tsx)). Its metadata reads simply "Youness JELLOULI's portfolio", with no service or location keywords ([app/layout.tsx](../app/layout.tsx)).

## v3 already answers the buyer's first minute

PRODUCT.md describes the target visitor as small businesses, clubs, hotels, independent professionals and founders who "decide within a minute whether to reach out" ([PRODUCT.md](../PRODUCT.md)). v3 is built for that minute. The hero H1 is "Websites, web apps and Shopify stores, built from spec to production." The subhead names him, Casablanca, the full scope (interface, backend, database, hosting) and "freelancing for clients in Morocco and abroad since 2022." The CTAs are "Get a quote" and "WhatsApp me" ([components/v3/ZelligePage.tsx](../components/v3/ZelligePage.tsx)). This matches the Copyhackers formula: the H1 states the offer for a specific reader, and the subhead says what it is, who it serves, and why him ([Copyhackers](https://copyhackers.com/2022/07/value-proposition-formula/)).

The rest of v3 follows the order practitioners recommend, where each section answers the visitor's next question ([SolidGigs](https://solidgigs.com/blog/inside-high-converting-websites-lessons-every-freelancer-can-use/)):

| Section | Content |
|---|---|
| Selected work | Five non-confidential case studies (AVSM, Appart Ali, GUVAE, Wifina, PetTracker), each with "The need / What I built / Stack" and a live link |
| Services | Four offers, each with "includes" chips |
| Process | Talk, Design, Build, Launch, with a written scope and quote after the first call, and a preview link during the build |
| About | Short, engineering-habits framing |
| More work | Secondary projects |
| Contact | A real error state and a WhatsApp fallback |

Sources: [components/v3/content.ts](../components/v3/content.ts), [components/v3/ContactForm.tsx](../components/v3/ContactForm.tsx).

WhatsApp as a co-primary CTA is the right call for the home market. **75% of Moroccan social users use WhatsApp and 95% of them connect daily** ([TelQuel](https://telquel.ma/instant-t/2025/05/30/reseaux-sociaux-au-maroc-whatsapp-facebook-et-instagram-dominent-19-des-marocains-toujours-hors-ligne_1935598/)). Internet penetration was **92.2%** in early 2025 ([DataReportal](https://datareportal.com/reports/digital-2025-morocco)).

v3 is not shippable yet. Both routes are set to `noindex`. The code is untracked in git. GUVAE has no screenshot. The project's own design contract says the build is unfinished until a finish review and DESIGN.md exist, and neither does ([app/v3/page.tsx](../app/v3/page.tsx), [.impeccable/surfaces/app-v3-page-tsx.md](../.impeccable/surfaces/app-v3-page-tsx.md)).

There is also a strategic choice to make. `/v3-both` mixes clients and recruiters: it swaps the WhatsApp CTA for "Download CV" and adds Experience and Skills sections. NN/g's 2026 hiring guidance and Copyhackers' "rule of one" both say to pick a single primary audience ([NN/g](https://www.nngroup.com/articles/ux-hiring-insights/), [Copyhackers](https://copyhackers.com/2022/07/value-proposition-formula/)). Because the owner is job-hunting at the same time (LinkedIn "Open to Work", the UltaHost application), the temptation to use the hybrid is real. **Use client-only `/v3` as the homepage, and move recruiter material to a separate `/cv` page linked from the footer and LinkedIn.**

## Trust comes from verifiable proof, which only the owner can supply

What persuades a client most is evidence they can check, not anything the code can generate. In GoDaddy Pro's study of 204 SMB owners who hired a web pro:

- **73% found their provider through recommendations.**
- **0% would pick a provider with neither a portfolio nor online recommendations.**
- **71% look for trends in feedback** rather than a perfect score.

([GoDaddy Pro](https://www.godaddy.com/resources/news/what-clients-want)). In NN/g's service-business study, **every participant said they would read reviews before hiring, and on-site testimonials were viewed skeptically** ([NN/g](https://nngroup.com/articles/trustworthy-design/)). Two things follow. Testimonials need an identifiable name, role, company and link to count. And off-site proof (LinkedIn recommendations, a Google Business Profile, live client sites with a "site by" credit) does more than polished quotes on the site.

Neither version has any of this, and PRODUCT.md forbids inventing it: "testimonials, client logos used with permission, prices, metrics… must not be fabricated" ([PRODUCT.md](../PRODUCT.md)). The audit also found that no project in either version states a result. v3's "need" lines describe intent, not impact ([components/v3/content.ts](../components/v3/content.ts)). Case-study guidance consistently ends on business outcomes, with numbers where they exist ([LogRocket](https://blog.logrocket.com/ux-design/how-to-write-ux-ui-case-study-guide/), [Lyssna](https://www.lyssna.com/blog/ux-designer-portfolio/)). For now, the honest substitutes are:

- live `.ma` and client domains that visitors can check themselves;
- endorsements from former colleagues or managers ([Freelancers Union](https://blog.freelancersunion.org/2014/05/28/how-build-portfolio-scratch-little-experience/));
- side projects clearly labelled as such and presented as products ([Fueler](https://fueler.io/blog/how-to-build-a-freelance-portfolio-with-no-experience));
- process transparency, which NN/g found raised trust in service firms ([NN/g](https://nngroup.com/articles/trustworthy-design/)).

v3 already uses the first and last. The owner holds two credibility assets v3 ignores: the UM6P HPC-AI hackathon and his Master's in Intelligent Systems Engineering ([PRODUCT.md](../PRODUCT.md), [cv/Youness-Jellouli-UltaHost.html](../cv/Youness-Jellouli-UltaHost.html)).

Up-front disclosure is the other trust gap. In NN/g's study, users **left a cleaning-service site after 35 seconds because rates were not listed**. Quick price ranges were fine; long quote forms were not ([NN/g](https://nngroup.com/articles/trustworthy-design/)). Productized "from" prices also pre-qualify leads ([Jonathan Stark](https://jonathanstark.com/ps)). Stark warns that prices far below the market "can undermine your credibility" ([Jonathan Stark](https://jonathanstark.com/daily/20161215-reader-questions-re-pricing-productized-services)). v3 has no price, no response time and no availability. SMBs hire freelancers for speed first ([Upwork](https://www.upwork.com/resources/how-smbs-are-using-freelancers)), so a stated reply window ("replies within 24h on weekdays") addresses that directly.

International clients mainly worry about communication, time zones and reliability ([Arc](https://arc.dev/employer-blog/us-vs-international-developers/)). Stating GMT+1, the languages he takes calls in, and invoicing and payment rails answers those worries. No price, rate range or availability exists anywhere in the repo, so the owner has to decide all of these.

## Playful edges, serious core: the zellige tiles are the right dose

NN/g's position on delight is clear. Surface delight works only on top of a functional, reliable, usable base, and **"forced surface delight comes with potential branding risks"** for audiences who value seriousness ([NN/g](https://www.nngroup.com/articles/theory-user-delight/)). The respected designer-developer sites follow that pattern: plain role-and-value copy, standard navigation, and one optional signature moment.

| Site | Signature moment | Source |
|---|---|---|
| Brittany Chiang | A single "Click to time travel" TARDIS that opens past versions | [brittanychiang.com](https://brittanychiang.com) |
| Josh Comeau | Delight limited to secondary controls (a cursor-bending rainbow, a like button you can press 16 times), with a "Disable sounds" toggle | [Josh Comeau](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/) |
| Bruno Simon | A 3D driving game with no HTML fast path to project info | [Awwwards](https://www.awwwards.com/brunos-portfolio-case-study.html) |

Bruno Simon's approach works because 3D is what he sells. For a business-site freelancer, it would hide what buyers need.

v3 already lands on the right dose. The design thesis explicitly "refuses the centred name, typewriter and row-of-equal-cards developer portfolio" ([.impeccable/surfaces/app-v3-page-tsx.md](../.impeccable/surfaces/app-v3-page-tsx.md)):

- Its one signature interaction is the Moroccan zellige tiles being "laid" on load.
- The motion is CSS-only and gated on `prefers-reduced-motion`.
- The palette uses a single ochre action colour.
- The design has square corners and no shadows.

Sources: [components/v3/zellige.css](../components/v3/zellige.css). This gives local identity and personality without blocking a task. It also meets WCAG 2.3.3, which asks that interaction-triggered motion can be disabled ([W3C](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)).

v2's devices are the wrong kind of playful. The full-screen particle canvas and the typewriter run every visit, have no reduced-motion handling, and add weight: MUI plus Emotion are loaded just for icons. That undercuts the "Fast… my highest priority" claim ([utils/Particles.tsx](../utils/Particles.tsx), [package.json](../package.json)). NN/g calls repeated animation a "roadblock to content" ([NN/g](https://www.nngroup.com/articles/animation-usability/)). Off-the-shelf effects like spotlight cursors are now commodity marketplace components and prove nothing ([Framer marketplace](https://www.framer.com/marketplace/components/cursor-spotlight)).

The UI/UX skill gap is real in both versions. v2 claims UI/UX in a typewriter. v3 shows it only through its own design, and its case studies describe engineering rather than design decisions. The strongest proof of craft comes from explaining reasoning. Rauno Freiberg's essays on why interactions feel right are an example ([rauno.me](https://rauno.me/craft/interaction-design)). NN/g notes that portfolio reviewers are often non-specialists, so "craft" has to be explained in terms they recognise ([NN/g](https://www.nngroup.com/articles/ux-hiring-insights/)).

Two additions would show craft and also help sell:

1. A "Key decisions" block in each case study, with three or so design or UX choices and their rationale.
2. One content-tied demo, such as a before/after slider on a real client site he rebuilt.

Small, quick, user-triggered touches such as a copy-email button with a "Copied" confirmation ([rauno.me](https://rauno.me)) fit the "under 300ms, purposeful" rule ([Emil Kowalski](https://emilkowal.ski/ui/you-dont-need-animations)). Making reliability visible is itself a trust signal. A hero whose text is the LCP element, Core Web Vitals inside the "good" thresholds (**LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1**), and respected reduced-motion settings all show it ([web.dev](https://web.dev/articles/vitals)).

## Conclusion

The redesign problem is mostly solved. The remaining problem is evidence and governance. v3's structure, copy and art direction already match what research and practitioners recommend for a client-facing site. The weak points are things code cannot produce: named testimonials, stated outcomes, a price anchor, a reply-time promise, and an accurate record of which projects he may show. That shifts the owner's next week from design work to messages to past clients (AVSM, Appart Ali, the Oussama Idrissi portfolio, GUVAE) asking for quotes and results.

Two uncertainties remain. First, none of the ordering, pricing or WhatsApp-versus-form advice is backed by controlled trials for solo freelancers; it rests on practitioner consensus and general credibility research. Second, the confidentiality conflict shows a process gap. A planning document said "never" and a merged commit did it anyway. A simple check, keeping the project list in one data file reviewed against PRODUCT.md, would stop it happening again.

## Prioritized action plan

### P0: today, before anything else

| # | Action | Detail |
|---|---|---|
| 1 | Resolve the ValetPass / oDoc conflict | Unless the owner has written SBS clearance, delete both entries from [utils/projectsList.ts](../utils/projectsList.ts), remove `valetpass` and `odoc` images from `public/images/projects/`, and redeploy v2. If he has clearance, update PRODUCT.md and linkedin-update.md to match. |
| 2 | Confirm former-employer permissions | Check Wifina (CyberScale) and IBC (besoins-competences.fr, "Not Public Yet") before they appear anywhere. |

### P1: finish and ship v3 as the homepage

| # | Keep from v3 | Required finishing work |
|---|---|---|
| 3 | Client-only `/v3` structure (Hero → Work → Services → Process → About → More work → Contact), offer H1, "Get a quote" nav CTA, WhatsApp deep link, contact form with error state, zellige tile system and reduced-motion gating | Run the finish review, write DESIGN.md, lint/build, then move v3 to `/`, remove `noindex`, and commit the untracked files |
| 4 | Five non-confidential case studies with need / built / stack / live link | Add a GUVAE screenshot; fix any copy errors carried over |
| 5 | `/v3-both` recruiter content | **Do not use as the homepage.** Turn Experience, Skills and Download CV into a `/cv` page linked from the footer and LinkedIn |

### P1: cut from v2 (when v3 replaces it, keep none of these)

Cut each of these:

- The typewriter of job titles.
- The "Open PDF Resume" hero CTA.
- The four adjective About cards.
- The "Tech Stack" logo wall and "Skills" nav item.
- The technology-logo project filter.
- The particle canvas background.
- The Instagram link.
- The generic "Youness JELLOULI's portfolio" metadata.
- These projects from the main showcase: Tabibi, Creon AI clone, SMS (WIP), OPTIM'STOCK, PCC, EduConnect, Digital Mind, Portfolio v1 and v2.
- The MUI and Emotion icon dependency, if nothing else uses it.

If old versions are kept as an archive or easter egg (Chiang's "time travel" pattern), scrub the confidential entries first.

### P2: add (code work the owner or an agent can do)

| # | Addition | Why |
|---|---|---|
| 6 | "Key decisions" block (3 decisions + rationale + visual) in each case study, and optional detail pages | Shows UI/UX reasoning rather than claiming it ([rauno.me](https://rauno.me/craft/interaction-design)) |
| 7 | Response-time line beside every CTA and in the success message, plus GMT+1 and languages | Speed and communication are what SMB and international buyers screen for ([Upwork](https://www.upwork.com/resources/how-smbs-are-using-freelancers), [Arc](https://arc.dev/employer-blog/us-vs-international-developers/)) |
| 8 | Form fields: project type (select) and budget range (select, MAD and EUR, with "not sure yet") | Qualifies leads; cutting fields is "far from being an absolute truth" ([CXL](https://cxl.com/blog/reduce-form-fields/)) |
| 9 | Optional Cal.com or Calendly embed on the form's success state, not as a second form step | Avoids two-step drop-off ([Chili Piper](https://www.chilipiper.com/article/embed-calendar-landing-pages)) |
| 10 | FAQ: price, timeline, maintenance, languages, payment, hosting | Up-front disclosure ([NN/g](https://nngroup.com/articles/trustworthy-design/)) |
| 11 | Tracking: `generate_lead` on form success, plus `whatsapp_click`, `email_click` and `booking_click` events | GA4 lead reporting ([Google](https://support.google.com/analytics/answer/9267735)) |
| 12 | Copy-email button with "Copied" feedback; one content-tied demo (for example a before/after slider on a real client site) | Playful edge that also converts ([rauno.me](https://rauno.me)) |
| 13 | French version at `/fr/` with reciprocal hreflang and x-default | Serves Moroccan B2B and France ([Google Search Central](https://developers.google.com/search/docs/specialty/international/localized-versions)) |
| 14 | Lighthouse / Core Web Vitals check on mobile, keeping hero text as the LCP element | Turns "fast" into a verifiable claim ([web.dev](https://web.dev/articles/vitals)) |
| 15 | Hackathon and Master's degree as a one-line credibility note in About | Real assets currently unused |

### P2: content only the owner can gather (nothing here may be invented)

| # | Item | Notes |
|---|---|---|
| 16 | **Testimonials** from AVSM, Appart Ali, Oussama Idrissi, GUVAE and other clients | Full name, role, company, link and a photo if possible, with written permission. Ask what changed and how communication felt. Add a proof strip after the hero only once at least one is real. |
| 17 | **Outcomes per project** | Launch dates, bookings, members, orders, time saved, load time: whatever the client confirms. Otherwise state qualitative results honestly. |
| 18 | **Off-site proof** | LinkedIn recommendations (including former colleagues and managers), a Google Business Profile, Malt or other review profiles, and "site by" credits on client sites. |
| 19 | **Prices** | "From X MAD / from €X" for each of the four services, plus a custom-project floor. Avoid signalling "cheap offshore". |
| 20 | **Availability and terms** | Reply window, next start date, auto-entrepreneur registration status, invoicing and contract practice, accepted payment rails (bank transfer, Wise, PayPal). |
| 21 | **Permissions** | ValetPass and oDoc (SBS), Wifina (CyberScale), IBC, and any client logos. |
| 22 | **Assets** | GUVAE screenshot, a current professional photo, and screenshots of the perfume-brand Shopify theme and other freelance work listed on LinkedIn but on neither site, if those clients agree. |
| 23 | **French copy** | Written natively, not machine-translated. |
