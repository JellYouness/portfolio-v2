import { tr, type Lang } from './i18n';
import { processSteps } from './steps';

// Content of the /services/[slug] pages. Facts only: no prices, timelines, metrics or testimonials (see PRODUCT.md).
// `projects` are project names from the DB; they show as related work, linking to their case study when there is one.

export type Service = {
    key: string; // same in both languages, links a page to its translation
    slug: string;
    title: string;
    metaTitle: string;
    description: string;
    accent: string;
    accentInk: string;
    accentInkDark: string;
    intro: string[];
    includes: [string, string][];
    stack: string[];
    projects: string[];
    extraWork?: { name: string; kind: string; href: string; label: string };
    faq: [string, string][];
};

const sharedFaq: [string, string][] = [
    [
        'How much does it cost?',
        'It depends on the scope. After a short call I send a written scope and a quote, so you know exactly what you get before any work starts.'
    ],
    [
        'Do you work with clients outside Morocco?',
        'Yes. I am based in Casablanca and work with clients in Morocco, France and abroad, remotely. We can talk in English, French or Arabic.'
    ]
];

const en: Service[] = [
    {
        key: 'website-development',
        slug: 'website-development',
        title: 'Websites for businesses and clubs',
        metaTitle: 'Website Development for Businesses and Clubs in Morocco',
        description:
            'Freelance website development in Casablanca, Morocco: a fast, clear site your customers find on Google, with an admin panel to update it yourself. Design, build, SEO, domain and hosting.',
        accent: '#16a34a',
        accentInk: '#15803d',
        accentInkDark: '#4ade80',
        intro: [
            'A website is often the first thing a customer sees of your business, club or hotel. I design and build sites that load fast, read clearly on a phone and show up on Google when people search for what you do.',
            'Every site comes with an admin panel, so you can publish news, change prices or add photos yourself, without calling a developer each time. I take care of the domain and the hosting too, so you get one person from the first sketch to the live site.'
        ],
        includes: [
            ['Design and build', 'Pages designed around your customers and what you want them to do: call, book, buy or visit.'],
            ['Admin panel / CMS', 'Edit text, photos, news and listings yourself from a private dashboard.'],
            ['SEO basics', 'Clean page titles, descriptions, sitemap and structured data, so Google understands your site.'],
            ['Speed and mobile', 'Built with Next.js and optimized images, so pages open fast on any phone.'],
            ['Domain and hosting', 'Set up, connected and secured with HTTPS. Nothing for you to configure.'],
            ['Multi-language', 'French, English and right-to-left Arabic when your audience needs it.']
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'PostgreSQL', 'Vercel'],
        projects: ['AVSM Volleyball Club', 'Zen Hotel', 'Oussama Idrissi'],
        faq: [
            [
                'Can I update the website myself?',
                'Yes. Each site comes with an admin panel where you change text, photos and news yourself. The AVSM volleyball club staff publish their results and news this way.'
            ],
            [
                'Will my website show up on Google?',
                'I set up the technical SEO: page titles, descriptions, a sitemap, structured data and fast pages. Ranking also depends on your content and other sites linking to you, and I can advise on both.'
            ],
            ...sharedFaq
        ]
    },
    {
        key: 'web-app-saas-development',
        slug: 'web-app-saas-development',
        title: 'Web apps and SaaS',
        metaTitle: 'Web App and SaaS Development, Freelance Full-Stack Developer',
        description:
            'Custom web apps and SaaS products built end to end: booking platforms, dashboards, client portals and internal tools with Next.js, NestJS, Laravel and PostgreSQL. Freelance full-stack developer in Morocco.',
        accent: '#0284c7',
        accentInk: '#0369a1',
        accentInkDark: '#38bdf8',
        intro: [
            'Booking platforms, dashboards, client portals, internal tools: when a spreadsheet or a paper process holds your business back, a web app can take its place. I build the logic, the database and the interface as one product.',
            'I work full-stack, from the functional spec to the production release: architecture, backend, frontend, payments, deployment and the tests that keep it working. You talk to the person who writes the code.'
        ],
        includes: [
            ['Accounts and roles', 'Sign-up, login and permissions, so each user sees only what they should.'],
            ['Payments', 'Online payments and subscriptions with Stripe.'],
            ['APIs and integrations', 'REST APIs, background jobs and connections to the tools you already use.'],
            ['Dashboards', 'The numbers and lists your team needs, in one place.'],
            ['AI features', 'Assistants that answer your customers, built on your own content.'],
            ['Deployment and CI', 'Staging and production environments, automated checks and Docker images.']
        ],
        stack: ['TypeScript', 'Next.js', 'React', 'NestJS', 'Laravel', 'PostgreSQL', 'Supabase', 'Redis', 'Stripe', 'Docker'],
        projects: ['ValetPass', 'Appart Ali', 'Wifina', 'Invoicr', 'oDoc', 'IBC skills tool'],
        faq: [
            [
                'Can you build an MVP to test my idea?',
                'Yes. We pick the smallest set of features that proves the idea with real users, launch it, then grow it from what they actually use.'
            ],
            [
                'Who owns the code?',
                'You do. I hand over the code and every access at the end, so you can keep it running after the project.'
            ],
            ...sharedFaq
        ]
    },
    {
        key: 'shopify-store-development',
        slug: 'shopify-store-development',
        title: 'Shopify stores',
        metaTitle: 'Shopify Store Development and Customization in Morocco',
        description:
            'Shopify store setup and theme customization by a freelance developer in Casablanca: your brand, your catalogue, promotions and checkout, ready to take orders in Morocco or abroad.',
        accent: '#ea580c',
        accentInk: '#c2410c',
        accentInkDark: '#fb923c',
        intro: [
            'Shopify handles payments, stock and orders reliably. What makes a shop sell is how it looks and how easy it is to buy from. I set up your store and customize the theme to your brand, so it does not look like every other Shopify shop.',
            'I add your catalogue, collections and promotions, connect your domain and test the checkout from start to finish, so the store is ready to take orders in Morocco or abroad on launch day.'
        ],
        includes: [
            ['Theme customization', 'Your colors, fonts and layout, adjusted in the theme code when the editor is not enough.'],
            ['Catalogue', 'Products, variants, collections and photos organized so customers find things fast.'],
            ['Promotions', 'Discount codes, bundles and sales set up the way you want to run them.'],
            ['Checkout', 'Payments, shipping zones and taxes configured and tested end to end.'],
            ['Domain and email', 'Your own domain connected, with order emails that match your brand.']
        ],
        stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
        projects: [],
        extraWork: { name: 'GUVAE', kind: 'Shopify store', href: 'https://guvae.com', label: 'guvae.com' },
        faq: [
            [
                'Do I need Shopify, or a custom site?',
                'If you mainly sell products, Shopify is usually the faster and safer choice. If your business needs custom logic, like bookings or quotes, a custom web app fits better. I build both, so I can tell you which one fits after a short call.'
            ],
            ...sharedFaq
        ]
    },
    {
        key: 'website-maintenance',
        slug: 'website-maintenance',
        title: 'Care and improvements',
        metaTitle: 'Website and Web App Maintenance, Bug Fixes and New Features',
        description:
            'Already have a website or web app? I fix bugs, improve speed, add the features you need next and keep it running with monthly upkeep. Freelance full-stack developer in Casablanca, Morocco.',
        accent: '#7c3aed',
        accentInk: '#6d28d9',
        accentInkDark: '#a78bfa',
        intro: [
            'Your site or app already exists, but something is broken, slow, or missing. Maybe the developer who built it is gone. I read the code, find what is wrong and fix it, then add the features you need next.',
            'I work with the stacks most sites are built on: React and Next.js, Laravel and PHP, Node.js and NestJS, MySQL and PostgreSQL. For ongoing work, monthly upkeep keeps dependencies updated and problems caught early.'
        ],
        includes: [
            ['Bug fixes', 'Find the cause, fix it once, and check it does not come back.'],
            ['Performance', 'Faster pages and lighter images, which customers and Google both notice.'],
            ['New features', 'The next thing your users ask for, built to fit the code that is already there.'],
            ['Security updates', 'Dependencies and frameworks kept up to date.'],
            ['Monthly upkeep', 'A set amount of time each month for updates, fixes and small changes.']
        ],
        stack: ['React', 'Next.js', 'Laravel', 'PHP', 'Node.js', 'NestJS', 'MySQL', 'PostgreSQL'],
        projects: [],
        faq: [
            [
                'Can you work on a site someone else built?',
                'Yes. I start by reading the code and telling you what state it is in, then we decide together what to fix first.'
            ],
            ...sharedFaq
        ]
    }
];

const sharedFaqFr: [string, string][] = [
    [
        'Combien ça coûte ?',
        'Cela dépend du périmètre. Après un court appel, je vous envoie un périmètre écrit et un devis : vous savez exactement ce que vous obtenez avant que le travail commence.'
    ],
    [
        'Travaillez-vous avec des clients hors du Maroc ?',
        "Oui. Je suis basé à Casablanca et je travaille à distance avec des clients au Maroc, en France et ailleurs. On peut échanger en français, en anglais ou en arabe."
    ]
];

const fr: Service[] = [
    {
        key: 'website-development',
        slug: 'creation-site-web',
        title: 'Sites web pour entreprises et clubs',
        metaTitle: 'Création de Site Web pour Entreprises et Clubs au Maroc',
        description:
            "Création de site web à Casablanca, Maroc : un site rapide et clair que vos clients trouvent sur Google, avec un espace d'administration pour le modifier vous-même. Design, développement, SEO, domaine et hébergement.",
        accent: '#16a34a',
        accentInk: '#15803d',
        accentInkDark: '#4ade80',
        intro: [
            "Votre site est souvent la première chose qu'un client voit de votre entreprise, de votre club ou de votre hôtel. Je conçois et développe des sites qui se chargent vite, se lisent bien sur téléphone et apparaissent sur Google quand on cherche ce que vous faites.",
            "Chaque site est livré avec un espace d'administration : vous publiez des actualités, changez des prix ou ajoutez des photos vous-même, sans appeler un développeur à chaque fois. Je m'occupe aussi du domaine et de l'hébergement, vous avez donc un seul interlocuteur, du premier croquis au site en ligne."
        ],
        includes: [
            ['Design et développement', 'Des pages pensées pour vos clients et pour ce que vous attendez d’eux : appeler, réserver, acheter ou passer vous voir.'],
            ["Espace d'administration / CMS", 'Modifiez textes, photos, actualités et fiches vous-même depuis un tableau de bord privé.'],
            ['Bases du SEO', 'Titres de pages, descriptions, sitemap et données structurées propres, pour que Google comprenne votre site.'],
            ['Vitesse et mobile', 'Développé avec Next.js et des images optimisées, pour des pages rapides sur tous les téléphones.'],
            ['Domaine et hébergement', 'Configurés, connectés et sécurisés en HTTPS. Rien à paramétrer de votre côté.'],
            ['Multilingue', "Français, anglais et arabe de droite à gauche quand votre public en a besoin."]
        ],
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'PostgreSQL', 'Vercel'],
        projects: ['AVSM Volleyball Club', 'Zen Hotel', 'Oussama Idrissi'],
        faq: [
            [
                'Puis-je modifier le site moi-même ?',
                "Oui. Chaque site a un espace d'administration où vous changez textes, photos et actualités vous-même. Le staff du club de volley AVSM publie ainsi ses résultats et ses actualités."
            ],
            [
                'Mon site apparaîtra-t-il sur Google ?',
                "Je mets en place le SEO technique : titres, descriptions, sitemap, données structurées et pages rapides. Le classement dépend aussi de votre contenu et des sites qui renvoient vers le vôtre, et je peux vous conseiller sur les deux."
            ],
            ...sharedFaqFr
        ]
    },
    {
        key: 'web-app-saas-development',
        slug: 'developpement-application-web-saas',
        title: 'Applications web et SaaS',
        metaTitle: "Développement d'Application Web et SaaS, Développeur Full-Stack Freelance",
        description:
            "Applications web et SaaS sur mesure, de bout en bout : plateformes de réservation, tableaux de bord, portails clients et outils internes avec Next.js, NestJS, Laravel et PostgreSQL. Développeur full-stack freelance au Maroc.",
        accent: '#0284c7',
        accentInk: '#0369a1',
        accentInkDark: '#38bdf8',
        intro: [
            "Plateformes de réservation, tableaux de bord, portails clients, outils internes : quand un tableur ou un processus papier freine votre activité, une application web peut prendre le relais. Je développe la logique, la base de données et l'interface comme un seul produit.",
            "Je travaille en full-stack, de la spécification fonctionnelle à la mise en production : architecture, backend, frontend, paiements, déploiement et les tests qui la font tenir dans le temps. Vous parlez directement à la personne qui écrit le code."
        ],
        includes: [
            ['Comptes et rôles', 'Inscription, connexion et permissions, pour que chaque utilisateur ne voie que ce qui le concerne.'],
            ['Paiements', 'Paiements en ligne et abonnements avec Stripe.'],
            ['API et intégrations', 'API REST, tâches en arrière-plan et connexion aux outils que vous utilisez déjà.'],
            ['Tableaux de bord', 'Les chiffres et les listes dont votre équipe a besoin, au même endroit.'],
            ['Fonctions IA', 'Des assistants qui répondent à vos clients à partir de votre propre contenu.'],
            ['Déploiement et CI', 'Environnements de préproduction et de production, contrôles automatiques et images Docker.']
        ],
        stack: ['TypeScript', 'Next.js', 'React', 'NestJS', 'Laravel', 'PostgreSQL', 'Supabase', 'Redis', 'Stripe', 'Docker'],
        projects: ['ValetPass', 'Appart Ali', 'Wifina', 'Invoicr', 'oDoc', 'IBC skills tool'],
        faq: [
            [
                'Pouvez-vous développer un MVP pour tester mon idée ?',
                "Oui. On choisit le plus petit ensemble de fonctionnalités qui prouve l'idée auprès de vrais utilisateurs, on le lance, puis on le fait grandir selon ce qu'ils utilisent vraiment."
            ],
            [
                'À qui appartient le code ?',
                "À vous. Je vous remets le code et tous les accès à la fin, pour que vous puissiez le faire vivre après le projet."
            ],
            ...sharedFaqFr
        ]
    },
    {
        key: 'shopify-store-development',
        slug: 'creation-boutique-shopify',
        title: 'Boutiques Shopify',
        metaTitle: 'Création et Personnalisation de Boutique Shopify au Maroc',
        description:
            "Création de boutique Shopify et personnalisation du thème par un développeur freelance à Casablanca : votre marque, votre catalogue, vos promotions et le paiement, prêts à recevoir des commandes au Maroc ou à l'étranger.",
        accent: '#ea580c',
        accentInk: '#c2410c',
        accentInkDark: '#fb923c',
        intro: [
            "Shopify gère les paiements, le stock et les commandes de façon fiable. Ce qui fait vendre une boutique, c'est son apparence et la facilité d'achat. Je configure votre boutique et personnalise le thème à votre marque, pour qu'elle ne ressemble pas à toutes les autres boutiques Shopify.",
            "J'ajoute votre catalogue, vos collections et vos promotions, je connecte votre domaine et je teste le paiement de bout en bout : la boutique est prête à recevoir des commandes au Maroc ou à l'étranger dès le jour du lancement."
        ],
        includes: [
            ['Personnalisation du thème', "Vos couleurs, vos polices et votre mise en page, ajustées dans le code du thème quand l'éditeur ne suffit pas."],
            ['Catalogue', 'Produits, variantes, collections et photos organisés pour que vos clients trouvent vite.'],
            ['Promotions', 'Codes de réduction, lots et soldes configurés comme vous voulez les gérer.'],
            ['Paiement', 'Moyens de paiement, zones de livraison et taxes configurés et testés de bout en bout.'],
            ['Domaine et e-mails', 'Votre propre domaine connecté, avec des e-mails de commande à votre image.']
        ],
        stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
        projects: [],
        extraWork: { name: 'GUVAE', kind: 'Boutique Shopify', href: 'https://guvae.com', label: 'guvae.com' },
        faq: [
            [
                'Ai-je besoin de Shopify ou d’un site sur mesure ?',
                "Si vous vendez surtout des produits, Shopify est en général le choix le plus rapide et le plus sûr. Si votre activité a besoin d'une logique propre, comme des réservations ou des devis, une application web sur mesure convient mieux. Je fais les deux, donc je peux vous dire laquelle vous convient après un court appel."
            ],
            ...sharedFaqFr
        ]
    },
    {
        key: 'website-maintenance',
        slug: 'maintenance-site-web',
        title: 'Maintenance et améliorations',
        metaTitle: "Maintenance de Site Web et d'Application, Corrections et Nouvelles Fonctionnalités",
        description:
            "Vous avez déjà un site ou une application web ? Je corrige les bugs, améliore la vitesse, ajoute les fonctionnalités dont vous avez besoin et assure la maintenance mensuelle. Développeur full-stack freelance à Casablanca, Maroc.",
        accent: '#7c3aed',
        accentInk: '#6d28d9',
        accentInkDark: '#a78bfa',
        intro: [
            "Votre site ou votre application existe déjà, mais quelque chose est cassé, lent ou manquant. Peut-être que le développeur qui l'a construit n'est plus là. Je lis le code, je trouve ce qui ne va pas et je le corrige, puis j'ajoute les fonctionnalités dont vous avez besoin.",
            "Je travaille avec les technologies sur lesquelles reposent la plupart des sites : React et Next.js, Laravel et PHP, Node.js et NestJS, MySQL et PostgreSQL. Pour un suivi régulier, la maintenance mensuelle garde les dépendances à jour et détecte les problèmes tôt."
        ],
        includes: [
            ['Corrections de bugs', 'Trouver la cause, corriger une fois pour toutes et vérifier que le bug ne revient pas.'],
            ['Performance', 'Des pages plus rapides et des images plus légères, ce que remarquent vos clients comme Google.'],
            ['Nouvelles fonctionnalités', 'La prochaine demande de vos utilisateurs, construite pour s’intégrer au code existant.'],
            ['Mises à jour de sécurité', 'Dépendances et frameworks tenus à jour.'],
            ['Maintenance mensuelle', 'Un temps défini chaque mois pour les mises à jour, les corrections et les petits changements.']
        ],
        stack: ['React', 'Next.js', 'Laravel', 'PHP', 'Node.js', 'NestJS', 'MySQL', 'PostgreSQL'],
        projects: [],
        faq: [
            [
                "Pouvez-vous travailler sur un site construit par quelqu'un d'autre ?",
                "Oui. Je commence par lire le code et vous dire dans quel état il est, puis on décide ensemble de ce qu'il faut corriger en premier."
            ],
            ...sharedFaqFr
        ]
    }
];

export const services: Record<Lang, Service[]> = { en, fr };
export const steps = (lang: Lang) => processSteps.map(({ title, body }) => [tr(lang, title), tr(lang, body)] as const);

/** The same service in the other language, for hreflang and the language switch. */
export const serviceIn = (lang: Lang, key: string) => services[lang].find((s) => s.key === key)!;
