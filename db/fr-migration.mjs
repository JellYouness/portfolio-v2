// One-off: French columns + French text for /fr (2026-12-07). Safe to re-run.
// Run: node --env-file=.env.local db/fr-migration.mjs
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

const projects = {
    ValetPass: {
        kind: 'Plateforme de voiturier digitale',
        need: 'Palaces, riads et lieux événementiels géraient encore le voiturier avec des tickets papier.',
        built: "Des pass voiturier dans Apple Wallet et Google Wallet. Les clients demandent leur voiture d'un geste, et l'équipe voit chaque demande en temps réel.",
        note: 'fini les tickets papier'
    },
    'AVSM Volleyball Club': {
        kind: "Site de club + espace d'administration",
        need: "Un club de volley de Casablanca voulait un seul endroit pour ses fans et ses membres, et un moyen pour le staff de publier résultats, actualités et photos sans appeler un développeur.",
        built: "Le site public (équipes, matchs, classements, actualités, galerie, partenaires) et un espace d'administration privé où le staff met tout à jour lui-même.",
        note: 'le staff le met à jour'
    },
    'Appart Ali': {
        kind: 'Plateforme de réservation avec assistant IA',
        need: "Une entreprise de location courte durée voulait que ses clients trouvent et réservent ses appartements en direct, en plus du système Guesty qu'elle utilisait déjà.",
        built: "Annonces synchronisées en direct depuis l'API Guesty, recherche et filtres, paiements Stripe, comptes clients, et un assistant IA qui répond aux questions des voyageurs.",
        note: "une IA répond aux clients"
    },
    Wifina: {
        kind: 'Simulateur de prêt et pré-accord',
        need: 'Une plateforme de crédit belge voulait que ses visiteurs calculent leurs mensualités et obtiennent une réponse de pré-accord en ligne.',
        built: "Les simulateurs de prêt et le parcours de pré-accord étape par étape, avec une API Laravel derrière.",
        note: 'réponse en ligne, en minutes'
    },
    'Oussama Idrissi': { kind: 'Portfolio pour un monteur vidéo et motion designer' },
    oDoc: { kind: 'Gestion de cabinet médical, en cours' },
    'Zen Hotel': { kind: "Site d'hôtel avec réservation de chambres" },
    'IBC skills tool': { kind: 'Outil de données pour une région française' },
    Invoicr: { kind: 'SaaS de facturation, projet personnel' },
    'PetTracker Pro': { kind: 'App de suivi GPS pour animaux, projet personnel' },
    'Travel Flow': { kind: "Planificateur d'itinéraires (voyageur de commerce)" }
};

await sql`alter table projects add column if not exists kind_fr text not null default '', add column if not exists need_fr text not null default '',
    add column if not exists built_fr text not null default '', add column if not exists note_fr text not null default ''`;

for (const [name, p] of Object.entries(projects)) {
    const r = await sql`update projects set kind_fr = ${p.kind}, need_fr = ${p.need ?? ''}, built_fr = ${p.built ?? ''}, note_fr = ${p.note ?? ''} where name = ${name} returning id`;
    console.log(name, r.length ? 'ok' : 'NOT FOUND');
}

const [{ data: en }] = await sql`select data from content where key = 'resume'`;
const exp = (org) => en.experience.find((x) => x.org === org);
const resumeFr = {
    resume: {
        headline: 'Tech Lead et développeur full-stack. Je mène les produits web de la spécification à la production.',
        summary:
            "Plus de 3 ans à développer des applications web de bout en bout en TypeScript : API NestJS et Node.js, frontends React et Next.js, modèles de données PostgreSQL, livrés avec Docker et CI/CD. Je pilote la livraison chez SBS Data Factory et je travaille en freelance pour des clients au Maroc et en France depuis 2022.",
        glance: [
            ['Je recherche', 'Postes de développeur full-stack ou de Tech Lead'],
            ['Où', 'Casablanca, ou à distance'],
            ['Langues', 'Français, anglais, arabe'],
            ['Formation', 'Master, Ingénierie des Systèmes Intelligents (2026)']
        ]
    },
    experience: [
        {
            ...exp('SBS Data Factory'),
            role: 'Tech Lead, Développeur Full-Stack',
            period: 'Oct 2025 – aujourd’hui',
            points: [
                'Je pilote la livraison technique d’applications SaaS clients, de la spécification fonctionnelle à la mise en production : cadrage, revue de code, recette et mises en production.',
                'Backends en NestJS, TypeORM et PostgreSQL : API REST, authentification, permissions par rôle, tâches en arrière-plan Redis/BullMQ, paiements Stripe.',
                'Frontends en Next.js, React et TanStack (Query, Router, Start), avec des interfaces multilingues en français, anglais et arabe de droite à gauche.',
                'Développement sur Supabase : authentification, sécurité au niveau des lignes, isolation des données multi-tenant et les tests qui le prouvent.',
                'Mise en place des environnements de dev, préproduction et production, des pipelines CI et des images Docker ; rédaction des spécifications, de la documentation technique et des guides utilisateurs.'
            ]
        },
        {
            ...exp('Self-employed'),
            org: 'Indépendant',
            role: 'Développeur Full-Stack Freelance',
            place: 'Maroc et France',
            period: '2022 – aujourd’hui',
            points: [
                'Sites web, applications web et boutiques Shopify pour des petites entreprises, des clubs et des indépendants, du design au déploiement.',
                "Plateforme de réservation sur l'API Guesty avec paiements Stripe et un assistant OpenAI ; site de club avec son propre espace d'administration ; boutique Shopify pour une marque de sacs à main."
            ]
        },
        {
            ...exp('SMIAfrica'),
            role: 'Développeur Full-Stack (freelance)',
            period: 'Juin – sept. 2025',
            points: [
                'Développement d’une marketplace qui met en relation des clients avec des créateurs de contenu et des ambassadeurs.',
                'Chat et notifications en temps réel avec Pusher et le broadcasting Laravel ; rôles admin et super-admin avec permissions par rôle.',
                'Recherche avec filtres et pagination, parcours d’invitation et de proposition, support multilingue avec i18next.'
            ]
        },
        {
            ...exp('CyberScale'),
            role: 'Développeur Full-Stack',
            place: 'France, à distance',
            period: 'Juin 2024 – juin 2025',
            points: [
                'Développement et maintenance de plateformes clients en production, dont Wifina et IBC, sur une stack commune Next.js et Laravel.',
                'Pipelines de scraping (Puppeteer, Crawlee, Cheerio, rotation de proxies) qui alimentent la base de production.',
                "Intégration des API Google, authentification et permissions, interfaces d'administration ; contributions aux starters internes Next.js et Laravel."
            ]
        },
        {
            ...exp('CBI'),
            role: 'Consultant Cloud Junior (stage)',
            period: 'Sept. 2023 – janv. 2024',
            points: ['Support avant-vente et offres cloud Microsoft pour plus de 100 comptes clients ; gestion des abonnements via le programme CSP.']
        },
        {
            ...exp('IS-TECH'),
            role: 'Développeur Full-Stack Junior',
            period: 'Juil. – nov. 2023',
            points: [
                "Plateforme d'adhésion et de contrôle d'accès pour un club sportif : API REST avec authentification par jeton, règles d'accès par lecteur de badge et historique.",
                "Tableau de bord d'administration React avec Redux Toolkit, graphiques et génération de PDF."
            ]
        },
        {
            ...exp('Palmeraie Country Club'),
            role: 'Développeur Full-Stack (stage)',
            period: 'Juil. – sept. 2022',
            points: ["Application web de gestion des adhésions et des abonnements."]
        }
    ],
    skills: en.skills.map((g) => ({
        ...g,
        group: { Languages: 'Langages', Backend: 'Backend', Frontend: 'Frontend', Data: 'Données', 'DevOps and testing': 'DevOps et tests', AI: 'IA' }[g.group] ?? g.group,
        items: g.items.map((i) => ({ 'REST APIs': 'API REST', 'Auth and RBAC': 'Auth et RBAC' })[i] ?? i)
    })),
    education: [
        { degree: 'Master en Ingénierie des Systèmes Intelligents', period: '2024 – 2026', school: 'Université Hassan II, Casablanca' },
        { degree: 'Licence en Informatique (SMI)', period: '2023 – 2024', school: 'Université Hassan II, Casablanca' },
        { degree: 'DUT Génie Informatique', period: '2021 – 2023', school: 'Université Cadi Ayyad, Safi' }
    ],
    highlights: [
        { title: 'Hackathon HPC-IA UM6P', body: 'Programmation GPU en CUDA sur Toubkal, le supercalculateur de l’UM6P.' },
        { title: "Workflow natif IA", body: 'Claude Code, Cursor et Copilot au quotidien, avec un code généré relu et testé comme n’importe quelle pull request.' }
    ]
};
if (resumeFr.experience.some((x) => !x.org)) throw new Error('An experience entry was not found in the English resume.');
await sql`insert into content (key, data) values ('resume_fr', ${JSON.stringify(resumeFr)}::jsonb) on conflict (key) do update set data = excluded.data`;
console.log('resume_fr ok');
