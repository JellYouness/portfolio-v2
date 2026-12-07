# Playful-but-professional portfolio sites that demonstrate UI/UX and front-end craft

Research date: 2026-12-06. Sources were fetched or searched in this session. Anything not verified is listed under Gaps.

## Q1. Which real portfolio sites balance personality and professionalism, and how?

### Takeaway
The credible "playful" designer-developer sites keep the core information as plain, scannable HTML: name, role, what they do, work, contact. They put the personality into one or two small, optional devices, such as a hidden toy, a cursor-reactive element, a like button or a yearly concept. Sites where the playful device is the whole interface, like Bruno Simon's driving game, work as viral showpieces for creative/3D audiences, not as a template for clients who want reliability.

### Cited Findings
**Brittany Chiang (brittanychiang.com): restrained layout plus one toy**
- The hero states the role and value directly, "Frontend Engineer," with the tagline "I build accessible, pixel-perfect experiences for the web." The site has a "Skip to Content" link, anchor nav (About / Experience / Projects), an experience timeline with a résumé PDF, four featured projects plus an archive, and a writing list. — [brittanychiang.com](https://brittanychiang.com)
- The only overt playful element found in the page text is a spinning TARDIS image labeled "Click to time travel" (it links to older site versions). Her current role is listed as Senior Frontend Engineer, Accessibility, at Klaviyo (2024–present). — [brittanychiang.com](https://brittanychiang.com)
- A 2025-era roundup says her site's personality comes from typography, not an experimental layout. — [Elementor blog](https://elementor.com/blog/best-web-developer-portfolio-examples/)
- Device: one easter egg plus polish. Safeguard: everything else is conventional and accessible, which fits an accessibility specialist.

**Josh Comeau (joshwcomeau.com): many micro-delights layered on a content site**
- Rainbow on the homepage bends toward the cursor. Hovering for a few seconds reveals a "Rainbow Configurator". It was multiplayer through PartyKit until that service shut down in October 2026 and is now single-player. — [Josh Comeau, "How I Built My Blog" (2024, updated Oct 2026)](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- A like button can be pressed up to 16 times. He calls it "kind of silly" and says it is purely cute. The search trash icon "gobbles" characters one by one. Icons get "booped" with React Spring. Pages use cross-fade transitions, and there is a "Disable sounds" toggle. — [same](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Performance hygiene: Framer Motion is dynamically imported, Shiki is lazy-loaded, `useDeferredValue` handles slow highlighting, View Transitions are a progressive enhancement, and media queries are rem-based to respect font-size settings. Lighthouse is 88, the same as the old site. The post does not mention `prefers-reduced-motion`. — [same](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Device: delight lives in secondary controls (like, search clear, icons), never in reading or navigation. Sound comes with an off switch.

**Lynn Fisher (lynnandtonic.com): yearly redesign as the concept**
- She redesigns yearly and calls the portfolio "the one project I know I can make as weird as I want." She keeps an archive of every version. She now works on Netlify's in-house marketing design team. — [web.dev Designcember profile](https://web.dev/blog/community-highlights/lynn-fisher.md.txt)
- The current site is labeled "v. XIX". The nav is still simple: About, Work, Thoughts, Archive, RSS, Gifs. — [lynnandtonic.com](https://lynnandtonic.com)
- A roundup says it shows a portfolio can feel original "without sacrificing usability." — [Elementor blog](https://elementor.com/blog/best-web-developer-portfolio-examples/)
- Device: the experimental part is often responsive behaviour itself, so resizing the window is the toy. Safeguard: content and nav stay standard.

**Rauno Freiberg (rauno.me): craft shown through writing and demos, minimal chrome**
- The current site has a short bio, nav (Craft, History of Software Design, Projects, Field Notes), links to 2022 and 2023 archived versions, an email copy button with a "Copied" confirmation, and a "Make it fast / beautiful / … / soul" manifesto. It says he works with Vercel and Devouring Details. — [rauno.me](https://rauno.me)
- His essay "Invisible Details of Interaction Design" (July 2023) explains why interactions feel right. Examples include momentum kept on fling-to-dismiss, pinch as a fine-motor gesture, and shaking the mouse to find the macOS pointer. — [rauno.me/craft/interaction-design](https://rauno.me/craft/interaction-design); republished at [Every](https://every.to/p/invisible-details-of-interaction-design)
- Device: the site is a lab of interactive essays. Credibility comes from explaining the reasoning, not just showing effects.

**Bruno Simon (bruno-simon.com, 2025 rebuild): the site is a game**
- The site is a 3D island you drive a car around, with a timed circuit, a daily leaderboard, achievements, vehicle skins, "Whispers" and a global cookie counter. It is built with Three.js plus TSL (WebGPU when available, WebGL fallback). — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html); [Codrops/summary via news.hada.io](https://news.hada.io/topic?id=24963)
- Heavy performance work: instancing, frustum culling, compressed textures (ETC1S/UASTC), DRACO, and a lower-quality mobile preset. He says "if the experience runs at 10 FPS, no one will stick around." — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html)
- He avoided traditional HTML UI. The case study describes no non-3D fallback, no fast path to project info, no screen-reader support and no reduced-motion option. — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html)
- He credits his 2019 portfolio going viral with jump-starting his career. The code is MIT-licensed on GitHub (brunosimon/folio-2025). — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html); [news.hada.io](https://news.hada.io/topic?id=24963)
- Codrops ran a 2025 piece by another developer, "Self Doubt and the Quest for Fun: How I Ended up Turning my Portfolio into a Game", showing the game-portfolio trend continuing. The page returned 403, so it was not read. — [Codrops](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/)

**Others named in roundups**
- Tim Holman is described as "playful, experimental, and highly interactive", and Bruno Simon as a "masterclass" in playful design. — [Elementor blog](https://elementor.com/blog/best-web-developer-portfolio-examples/)

### Inferences
- There is a consistent pattern: a plain-language headline that says role and value, standard nav, and one signature interactive moment that rewards curiosity but is never required. Chiang, Comeau and Fisher all fit it.
- The most respected craft sites (Rauno, Comeau) show skill through explained detail, such as essays and interactive explainers, more than through spectacle. For a freelancer, a short case study explaining why an interaction was built a certain way is a strong proof of skill.
- Bruno Simon is the exception that proves the rule. His audience is studios and creative tech, and his offering is 3D, so the game is the product demo. For a small-business service offer, copying that would hide the info clients need.
- Versioned archives (Chiang's TARDIS, Rauno's 2022/2023 links, Fisher's archive) are a low-cost playful device that also signal longevity, which supports trust.

### Gaps
- Not verified this session: the current state of Emil Kowalski's site (emilkowal.ski), Paco Coursey (paco.me), Jhey Tompkins (jhey.dev), and the current Godly, Siteinspire, Bestfolios and Read.cv listings. Read.cv is reported to have shut down in 2025, but that was not verified here. Lynn Fisher's v. XIX concept could not be read from the text-only fetch.
- I did not confirm that Bruno Simon's 2025 site has a non-3D or accessible mode. The case study does not mention one.

## Q2. "Show, don't tell" patterns for UI skill

### Takeaway
The best-supported patterns are micro-interactions in secondary controls, interactive explainers or case studies, versioned archives, an optional sound or easter egg with a toggle, and tiny feedback moments like the copy-email confirmation. Each should be fast, purposeful and skippable.

### Cited Findings
- Copy-to-clipboard email with a "Copied" confirmation (Rauno) is a useful micro-interaction that is also a conversion aid. — [rauno.me](https://rauno.me)
- Cursor-reactive hero element with a hidden configurator after a hover delay (Comeau's rainbow). It is discoverable but stays out of the way. — [joshwcomeau.com](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Over-pressable like button, an animated search clear, and booped icons are delight placed in low-stakes controls. — [same](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Sound effects with a visible "Disable sounds" toggle. — [same](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)
- Easter egg that opens past versions (Chiang's TARDIS, "Click to time travel"). — [brittanychiang.com](https://brittanychiang.com)
- Interaction-design essays that dissect gestures are a way to show taste and reasoning. — [Rauno, Invisible Details](https://rauno.me/craft/interaction-design)
- Animation rules from Emil Kowalski. Every animation needs a purpose. Rarely seen moments can delight, but frequent interactions (e.g. a hover used many times a day) "would likely benefit the most from having no animation at all." Never animate keyboard-initiated actions. Keep UI animations under 300ms, since a 180ms dropdown feels faster than a 400ms one. Tooltips get a delay on first open and are instant for adjacent ones. — [Emil Kowalski, "You Don't Need Animations"](https://emilkowal.ski/ui/you-dont-need-animations)
- Spotlight/flashlight cursor effects are now commodity components sold in the Framer marketplace and 21st.dev, so they no longer signal custom skill. — [Framer marketplace](https://www.framer.com/marketplace/components/cursor-spotlight); [21st.dev](https://21st.dev/@berkcangumusisik/components/spotlight-card); [Speckyboy on flashlight trend](https://speckyboy.com/flashlight-effect-web-design-trend.md)

### Inferences
- Off-the-shelf effects (spotlight cursors, generic marquee, magnetic buttons) prove little. Custom interactions tied to the project content, like a before/after slider on a real client redesign or a live mini version of a component built for a client, show both skill and relevance to the buyer.
- Custom 404 pages and theme toggles are low-risk places for personality because they never block a primary task. No primary source was gathered on them this session.

### Gaps
- No fetched source on custom 404s, theme toggles, or scrollytelling case studies specifically. Godly and Awwwards galleries were not crawled.

## Q3. Research on delight vs usability, motion and performance

### Takeaway
NN/g's position is clear. Surface delight (animations, witty copy, sound) only works on top of functional, reliable, usable foundations, following Aarron Walter's hierarchy. Forced whimsy is a brand risk for "serious" brands. Animation should be sparing, fast and meaningful. Reduced-motion support and Core Web Vitals give hard limits.

### Cited Findings
- NN/g (Therese Fessenden, 2017) separates surface delight (animations, microcopy, imagery, sound), which is "local and contextual", from deep delight, which needs flow and the whole product to work. — [NN/g, A Theory of User Delight](https://www.nngroup.com/articles/theory-user-delight/)
- Aarron Walter's hierarchy (from *Designing for Emotion*) runs functional, then reliable, then usable, then pleasurable. NN/g: "a product can be delightful only if it is usable." — [NN/g](https://www.nngroup.com/articles/theory-user-delight/)
- NN/g says "Forced surface delight comes with potential branding risks". Humor or gimmicks can seem insincere for brands seen as serious or traditional. The examples given are sites where animation undermined legibility, and "users remember the bad more than the good." — [NN/g](https://www.nngroup.com/articles/theory-user-delight/)
- NN/g also frames delight as a three-legged stool. — [NN/g video](https://www.nngroup.com/videos/delightful-ux/); [NN/g pillars of user delight](https://www.nngroup.com/articles/pillars-user-delight/)
- NN/g on animation (Aurora Harley, 2014): a cause-and-effect animation must begin within 0.1s of the user action. "Animations that are repeatedly encountered are roadblocks to content." Peripheral motion distracts, and sliding grabs attention more than fading. "Employ animations sparingly and only when they add meaning." The article notes whimsy suits sites for kids and teens but can distract. — [NN/g, Animation for Attention and Comprehension](https://www.nngroup.com/articles/animation-usability/)
- WCAG 2.3.3 Animation from Interactions (AAA) says interaction-triggered motion should be possible to disable unless essential, to protect people with vestibular disorders. The suggested technique is C39 (CSS `prefers-reduced-motion`), with SCR40 for JS. — [W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)
- Core Web Vitals "good" thresholds are LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1, measured at the 75th percentile of page loads, split by mobile and desktop. — [web.dev Web Vitals](https://web.dev/articles/vitals)
- Making a site interactive has a cost. Comeau notes many components became Client Components because of interactions, and he keeps the cost down with dynamic imports. — [joshwcomeau.com](https://www.joshwcomeau.com/blog/how-i-built-my-blog-v2/)

### Inferences
- A practical budget for a client-facing portfolio: the hero text is the LCP element (not a canvas or video), there is no layout shift from entrance animations, and every motion has a `prefers-reduced-motion: reduce` branch. This turns the delight into evidence of reliability.
- The 0.1s response rule (NN/g) and the <300ms rule (Kowalski) together set the ceiling: playful motion should be quick, user-triggered and skippable.

### Gaps
- No controlled study was found that measures whether playful portfolios convert better or worse with business clients. The evidence is expert guidance plus case examples.

## Q4. Anti-patterns

### Takeaway
The anti-patterns with the strongest evidence are scrolljacking (NN/g usability testing), heavy 3D that hides information or hurts load, repeated non-skippable animation, the converged "AI template" look, and self-rated skill bars. The last two are practitioner consensus rather than research.

### Cited Findings
- Scrolljacking: NN/g found it "poses significant threats to user control and freedom, discoverability, attention, efficiency, and task success." Testers thought their mouse was broken, refreshed the page or left. The worst cases changed scroll rate while the user also had to read text. — [NN/g, Scrolljacking 101](https://www.nngroup.com/articles/scrolljacking-101/)
- Scrolljacking also hurts assistive-technology users. — [Webflow accessibility checklist](https://webflow.com/accessibility/checklist/task/avoid-scrolljacking)
- Heavy 3D: even Bruno Simon treats frame rate as existential ("if the experience runs at 10 FPS, no one will stick around") and ships a reduced mobile preset. His site also has no HTML UI for projects, which is fine for his niche but would bury key info for SMB buyers. — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html)
- Non-skippable or repeated animation is a "roadblock to content". NN/g's example is a hamburger menu transition that replays on every use. — [NN/g](https://www.nngroup.com/articles/animation-usability/)
- "AI template" look: critics list overused purple gradients, bento layouts used without originality, generic dashboard visuals, and stock or emoji-like icons. — [Brafton](https://www.brafton.com/blog/graphics/weve-seen-this-website-before-ai-design-and-development/). Tailwind's indigo defaults are blamed for the "AI purple" convergence. — [DEV, alanwest](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p). Creative Bloq covers the broader sameness: "Everything looks the same." — [Creative Bloq](https://www.creativebloq.com/ai/everything-looks-the-same-now-what); [Built In, AI makes bad design look good enough](https://builtin.com/articles/ai-design-slop-era)
- These critiques target sameness, not bento grids or gradients as such. Varied, intentional asymmetric grids are still considered fine. — [Anti AI slop ban list (community guide)](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list) (practitioner opinion)
- Skill bars: developers argue self-ratings are vague, can't be compared across people, invite exaggeration and are hard to read. Suggested replacements are evidence (projects, code) or a coarse 3-level scale. — [DEV, "Do not put skill bars on your resume"](https://dev.to/tim012432/do-not-put-skill-bars-on-your-resume-lh6/comments) (forum opinion, not research)
- Stock/filler imagery is ignored as filler, and typos and broken links quickly erode credibility. — summarized from [NN/g trustworthy design](https://nngroup.com/articles/trustworthy-design/) and [Stanford Web Credibility Project](https://Www.Wikipedia.org/wiki/Stanford_Web_Credibility_Project) (search snippets, not fetched in full)

### Inferences
- For a small-business-facing freelancer, a broken easter egg or janky animation is worse than none, because it signals unreliability, the exact trait SMB clients screen for. QA the playful bits as hard as the contact form.
- "Mystery navigation" (unlabeled icons, hidden menus, nav only inside a canvas) breaks the information-scent conventions that every credible example above keeps.

### Gaps
- No fetched NN/g source specifically on "mystery meat navigation". No quantitative data on the bounce cost of WebGL portfolios.

## Q5. How much playfulness for small-business clients who value reliability?

### Takeaway
Use a "serious core, playful edges" model. The top screen, services, proof (client work and results), pricing or process, and contact should be as clear and fast as a well-run business site. Personality belongs in voice, one signature interaction, and optional easter eggs. NN/g explicitly warns that forced whimsy can read as insincere for brands perceived as serious.

### Cited Findings
- Visual design is a top credibility cue. In Stanford's research about 46% of consumers judged credibility partly on overall visual design. — [Stanford Web Credibility Project (via search summary)](https://Www.Wikipedia.org/wiki/Stanford_Web_Credibility_Project)
- NN/g's trust factors are design quality, up-front disclosure, comprehensive and current content, and connection to the wider web. They held across cultures in later studies. — [NN/g Trustworthy Design](https://nngroup.com/articles/trustworthy-design/); [Nielsen 1999 Alertbox](https://www.nngroup.com/alertbox/990307.html)
- Credibility builders from Fogg's research cited by NN/g include good visual design, third-party endorsements and a physical address. — [NN/g](https://www.nngroup.com/alertbox/990307.html) (search snippet)
- Forced surface delight carries branding risk for serious or traditional brands. — [NN/g](https://www.nngroup.com/articles/theory-user-delight/)
- Whimsy can distract, and NN/g positions it as suited to children's and teen sites. — [NN/g](https://www.nngroup.com/articles/animation-usability/)
- A third-party summary argues whimsy has real costs to accessibility and professional credibility. It fails when it interrupts flow, and data-dense or task-heavy contexts need clarity first. — [rjroy, Whimsy in Software Design](https://rjroy.github.io/ideas/exploring-whimsy/research/whimsy-in-software-design) (secondary, non-peer-reviewed)

### Inferences
- Rough dosage for an SMB-targeted freelancer site:
  - 0% whimsy on the critical path: hero value proposition, services, case-study outcomes, contact or booking, and load speed.
  - Small doses on secondary UI: hover or press feedback, copy-email confirmation, a playful 404, an archive or "past versions" link, optional sound behind a toggle.
  - One signature demo that doubles as a sales argument, e.g. an interactive before/after of a real small-business site you rebuilt, showing speed or conversion improvements. Here the playfulness proves you deliver results.
- Personality in copy (first-person, plain, warm) is the lowest-risk way to be memorable to SMB owners. It costs no performance and never blocks a task. This is consistent with Chiang's and Rauno's restrained sites.
- Making reliability visible (fast load, accessible, reduced-motion respected) is itself a trust signal for clients who will ask "will my site work?".

### Gaps
- No direct research was found on SMB owners' reactions to playful freelancer portfolios. The recommendations above are inferred from general credibility and delight research plus practitioner examples.
