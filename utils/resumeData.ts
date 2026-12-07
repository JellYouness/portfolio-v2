// Seed source only: the live /resume content is in Neon (edit it at /admin?tab=resume). Read by db/seed.mjs.
// Original note: data for the recruiter page (/resume). Source: the CV in cv/ and linkedin-update.md.

export const resume = {
  headline: "Tech Lead and full-stack developer. I take web products from spec to production.",
  summary:
    "3+ years building web applications end to end in TypeScript: NestJS and Node.js APIs, React and Next.js frontends, PostgreSQL data models, shipped with Docker and CI/CD. I lead delivery at SBS Data Factory and have freelanced for clients in Morocco and France since 2022.",
  glance: [
    ["Looking for", "Full-stack developer or Tech Lead roles"],
    ["Where", "Casablanca, or remote"],
    ["Languages", "English, French, Arabic"],
    ["Education", "Master's, Intelligent Systems Engineering (2026)"],
  ] as [string, string][],
};

export const resumeExperience = [
  {
    role: "Tech Lead, Full-Stack Developer",
    org: "SBS Data Factory",
    place: "Casablanca",
    period: "Oct 2025 – now",
    current: true,
    points: [
      "Lead technical delivery of client SaaS applications from functional spec to production release: scoping, code review, QA and releases.",
      "Build backends in NestJS, TypeORM and PostgreSQL: REST APIs, authentication, role-based permissions, Redis/BullMQ background jobs, Stripe payments.",
      "Build frontends in Next.js, React and TanStack (Query, Router, Start), with multi-language interfaces in French, English and right-to-left Arabic.",
      "Build on Supabase: auth, row-level security, multi-tenant data isolation and the tests that prove it.",
      "Set up dev, staging and production environments, CI pipelines and Docker images; write specs, technical docs and user guides.",
    ],
    stack: ["TypeScript", "NestJS", "TypeORM", "PostgreSQL", "Redis", "BullMQ", "Stripe", "Next.js", "React", "TanStack Query", "TanStack Router", "TanStack Start", "Supabase", "Tailwind", "i18next", "Docker", "CI/CD"],
  },
  {
    role: "Freelance Full-Stack Developer",
    org: "Self-employed",
    place: "Morocco and France",
    period: "2022 – now",
    points: [
      "Websites, web apps and Shopify stores for small businesses, clubs and independent professionals, from design to deployment.",
      "Booking platform on the Guesty API with Stripe payments and an OpenAI assistant; club website with its own admin CMS; Shopify store for a handbag brand.",
    ],
    stack: ["Next.js", "TypeScript", "React", "Prisma", "NextAuth", "Drizzle", "Neon Postgres", "Supabase", "Stripe", "Redis", "OpenAI", "S3", "Resend", "Shopify", "Liquid", "React Native", "Expo", "Vercel"],
  },
  {
    role: "Full-Stack Developer (freelance)",
    org: "SMIAfrica",
    place: "Casablanca",
    period: "Jun – Sep 2025",
    points: [
      "Built a marketplace connecting clients with content creators and ambassadors.",
      "Real-time chat and notifications with Pusher and Laravel broadcasting; admin and super-admin roles with role-based permissions.",
      "Search with filters and pagination, invitation and proposal flows, multi-language support with i18next.",
    ],
    stack: ["Next.js", "Laravel", "Laravel Sanctum", "Pusher", "React Query", "MUI", "i18next"],
  },
  {
    role: "Full-Stack Developer",
    org: "CyberScale",
    place: "France, remote",
    period: "Jun 2024 – Jun 2025",
    points: [
      "Built and maintained production client platforms, including Wifina and IBC, on a shared Next.js and Laravel stack.",
      "Built scraping pipelines (Puppeteer, Crawlee, Cheerio, proxy rotation) that feed the production database.",
      "Integrated Google APIs, auth and permissions, admin interfaces; contributed to the internal Next.js and Laravel starters.",
    ],
    stack: ["Next.js", "TypeScript", "Laravel", "MySQL", "Puppeteer", "Crawlee", "Cheerio", "Leaflet", "Google APIs", "MUI Data Grid"],
  },
  {
    role: "Junior Cloud Consultant (intern)",
    org: "CBI",
    place: "Casablanca",
    period: "Sep 2023 – Jan 2024",
    points: ["Supported pre-sales and Microsoft cloud offers for 100+ client accounts; managed subscriptions through the CSP program."],
    stack: ["Microsoft cloud", "CSP"],
  },
  {
    role: "Junior Full-Stack Developer",
    org: "IS-TECH",
    place: "Casablanca",
    period: "Jul – Nov 2023",
    points: [
      "Built a membership and access-control platform for a sports club: REST API with token auth, card-reader access rules and history.",
      "React admin dashboard with Redux Toolkit, charts and PDF generation.",
    ],
    stack: ["Laravel", "PHP", "React", "Redux Toolkit", "MUI", "Formik", "Yup", "ApexCharts", "MySQL"],
  },
  {
    role: "Full-Stack Developer (intern)",
    org: "Palmeraie Country Club",
    place: "Casablanca",
    period: "Jul – Sep 2022",
    points: ["Built a membership and subscription management web app."],
    stack: ["PHP", "JavaScript", "MySQL"],
  },
];

export const resumeSkills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "PHP", "SQL", "Python"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Express", "Laravel", "REST APIs", "Auth and RBAC", "Redis", "BullMQ", "Pusher", "WebSockets"] },
  { group: "Frontend", items: ["React", "Next.js", "React Native", "TanStack Query", "Redux Toolkit", "Tailwind", "MUI", "shadcn/ui"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Prisma", "TypeORM", "Drizzle"] },
  { group: "DevOps and testing", items: ["Git", "Docker", "GitHub Actions", "Vercel", "Google Cloud", "Cloudflare", "Jest"] },
  { group: "AI", items: ["Claude Code", "Cursor", "GitHub Copilot", "OpenAI API", "Ollama", "n8n"] },
];

export const education = [
  { degree: "Master's in Intelligent Systems Engineering", school: "Hassan II University, Casablanca", period: "2024 – 2026" },
  { degree: "Bachelor's in Computer Science (SMI)", school: "Hassan II University, Casablanca", period: "2023 – 2024" },
  { degree: "DUT in Computer Engineering", school: "Cadi Ayyad University, Safi", period: "2021 – 2023" },
];

export const highlights = [
  { title: "UM6P HPC-AI Hackathon", body: "GPU programming in CUDA on Toubkal, the UM6P supercomputer." },
  { title: "AI-native workflow", body: "Claude Code, Cursor and Copilot every day, with AI output reviewed and tested like any pull request." },
];
