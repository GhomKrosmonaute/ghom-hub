import type { Locale } from "@ghom/core";

/**
 * CV de GHOM, affiché sur ghom.fr/cv et exporté en PDF (`bun run cv:pdf`).
 * Source : le profil LinkedIn (expériences, formation) et le CV de la v2 du portfolio
 * (certifications, points forts). Pas de téléphone ni d'adresse : le CV est public.
 */
type Entry = { title: string; org: string; meta: string; period: string; points: string[] };

export type Cv = {
  name: string;
  role: string;
  headline: string;
  location: string;
  summary: string;
  contact: { label: string; href: string }[];
  ui: {
    pageTitle: string;
    description: string;
    back: string;
    download: string;
    print: string;
    experience: string;
    education: string;
    skills: string;
    highlights: string;
    certifications: string;
    interests: string;
  };
  experience: Entry[];
  education: Entry[];
  skills: { group: string; items: string[] }[];
  highlights: string[];
  certifications: string[];
  interests: string[];
};

const contact = [
  { label: "ghom.fr", href: "https://ghom.fr" },
  { label: "camille.abella@proton.me", href: "mailto:camille.abella@proton.me" },
  { label: "github.com/GhomKrosmonaute", href: "https://github.com/GhomKrosmonaute" },
  { label: "linkedin.com/in/ghom", href: "https://www.linkedin.com/in/ghom/" },
];

const skills = {
  langs: ["TypeScript", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
  front: [
    "React",
    "Next.js (App Router)",
    "Tailwind CSS",
    "TanStack Query",
    "Storybook",
    "three.js",
    "WebGL",
    "PixiJS",
  ],
  back: [
    "Node.js",
    "NestJS",
    "tRPC",
    "Express",
    "Bun",
    "Zod",
    "PostgreSQL",
    "Prisma",
    "Drizzle ORM",
    "discord.js",
  ],
  quality: [
    "Playwright",
    "Jest",
    "GitHub Actions",
    "Docker",
    "Turborepo",
    "Git",
    "Linux",
    "Vercel",
  ],
};

export const cv: Record<Locale, Cv> = {
  fr: {
    name: "Camille « Ghom » Abella",
    role: "Développeur full-stack & game dev",
    headline: "TypeScript · React · Next.js · Node.js",
    location: "Perpignan, France · télétravail",
    summary:
      "Développeur full-stack TypeScript (React, Next.js, Node.js, PostgreSQL) avec 7 ans d'expérience entre produit SaaS, serious games et open source. J'interviens de bout en bout, du schéma de base de données à l'interface animée, avec des tests automatisés, une CI/CD fiable et un goût prononcé pour les interfaces qui ont du caractère et les architectures qui restent simples. Habitué au full remote, je cherche un CDI ou des missions freelance en télétravail.",
    contact,
    ui: {
      pageTitle: "CV",
      description:
        "CV de Camille « Ghom » Abella, développeur full-stack et game dev : expériences, formation et compétences.",
      back: "Retour au hub",
      download: "Télécharger le PDF",
      print: "Imprimer",
      experience: "Expérience professionnelle",
      education: "Formation",
      skills: "Compétences",
      highlights: "Points forts",
      certifications: "Certifications",
      interests: "Centres d'intérêt",
    },
    experience: [
      {
        title: "Développeur web full-stack",
        org: "Danim",
        meta: "CDI · à distance · SaaS de création vidéo pour l'immobilier",
        period: "déc. 2024 – nov. 2026",
        points: [
          "Éditeur de vidéos en ligne : formulaires dynamiques, timeline, glisser-déposer, médiathèque et animations (React, Next.js, TypeScript).",
          "Fonctionnalités livrées de bout en bout, de la base de données au back-office : membres et invitations, double authentification (2FA), connexion OAuth aux réseaux sociaux, feature flags (tRPC, PostgreSQL, Drizzle ORM).",
          "Tests end-to-end Playwright (dont 20 scénarios d'inscription et d'onboarding) et CI/CD GitHub Actions : exécution en parallèle et correction des tests instables.",
          "IA appliquée au développement : traduction multilingue automatisée en CI (AWS Bedrock), revue de code et triage assistés par agents (Claude Code).",
          "Équipe R&D (prototypes et explorations techniques), puis équipe produit : développement en équipe sur un monorepo Turborepo, coding collaboratif et revue de code systématique.",
        ],
      },
      {
        title: "Développeur indépendant",
        org: "Freelance",
        meta: "À distance",
        period: "depuis sept. 2023",
        points: [
          "Projets web et jeux vidéo en TypeScript, de la conception à la mise en ligne.",
          "Création de ghom.fr : monorepo Next.js 16, scène 3D three.js, PostgreSQL, Prisma et console d'administration, déployé sur Vercel.",
          "Fondation du studio No Brain No Game : jeux tactiques jouables dans le navigateur, dont RogueKill, à génération procédurale (TypeScript, PixiJS), conçu, développé et sorti sur le web et Google Play.",
        ],
      },
      {
        title: "Développeur",
        org: "Play Curious",
        meta: "Alternance · Perpignan",
        period: "juil. 2020 – sept. 2023",
        points: [
          "Studio de serious games : développement de jeux vidéo, web et mobile, gestion de projet.",
          "Développeur principal de CRISPR Crunch, puzzle game mobile sur l'édition génétique : gameplay, interface, animations et intégration mobile.",
          "Premier contributeur de RedMetrics, plateforme open source d'analytics pour jeux : API, PostgreSQL, tableau de bord React et SDK JavaScript (TypeScript, Express, Docker).",
          "Jeux web Neuroboost (PixiJS), Sea Rescue (three.js) et Edenred Boat Quest, ce dernier conçu en moins d'un mois.",
        ],
      },
      {
        title: "Développeur web",
        org: "Agence Point Com",
        meta: "Stage · Perpignan",
        period: "mai – juin 2019",
        points: ["Back-end PHP et développement de plugins WordPress."],
      },
    ],
    education: [
      {
        title: "Master 2 Cybersécurité",
        org: "L'Idem, Perpignan",
        meta: "",
        period: "2022 – 2023",
        points: [],
      },
      {
        title: "Master 1 Chef de projet",
        org: "L'Idem, Perpignan",
        meta: "",
        period: "2021 – 2022",
        points: [],
      },
      {
        title: "Concepteur développeur d'applications desktop et mobile",
        org: "L'Idem, Perpignan",
        meta: "Diplômé",
        period: "2020 – 2021",
        points: [],
      },
      {
        title: "Développeur web et applications mobiles",
        org: "L'Idem, Perpignan",
        meta: "Diplômé",
        period: "2019 – 2020",
        points: [],
      },
      {
        title: "Développement web & web design",
        org: "L'Idem, Perpignan",
        meta: "",
        period: "2019",
        points: [],
      },
    ],
    skills: [
      { group: "Langages", items: skills.langs },
      { group: "Front-end", items: skills.front },
      { group: "Back-end", items: skills.back },
      { group: "Tests & CI/CD", items: skills.quality },
      { group: "IA", items: ["Claude Code", "Agents IA", "AWS Bedrock"] },
      { group: "Aussi", items: ["UI / UX", "Game design", "Cybersécurité", "RGPD"] },
    ],
    highlights: [
      "Fondateur des Laboratoires JS (2018) : près de 1000 personnes réunies sur Discord pour apprendre le JavaScript.",
      "Open source : Bot.ts, framework TypeScript pour bots Discord, et d'autres librairies npm (@ghom/orm, @ghom/booyah…).",
      "3ᵉ place au Startup Weekend Perpignan (2019).",
    ],
    certifications: [
      "SecNumacadémie (ANSSI) : bonnes pratiques en cybersécurité",
      "L'Atelier RGPD (CNIL) : connaissances RGPD",
    ],
    interests: ["Production musicale (FL Studio)", "Création graphique (suite Adobe)"],
  },
  en: {
    name: "Camille “Ghom” Abella",
    role: "Full-stack & game developer",
    headline: "TypeScript · React · Next.js · Node.js",
    location: "Perpignan, France · remote",
    summary:
      "Full-stack TypeScript developer (React, Next.js, Node.js, PostgreSQL) with 7 years of experience across a SaaS product, serious games and open source. I work end to end, from the database schema to the animated interface, with automated tests, reliable CI/CD and a taste for interfaces with character and architectures that stay simple. Used to fully remote work, I am looking for a permanent role or freelance contracts, remote.",
    contact,
    ui: {
      pageTitle: "Résumé",
      description:
        "Résumé of Camille “Ghom” Abella, full-stack and game developer: experience, education and skills.",
      back: "Back to the hub",
      download: "Download the PDF",
      print: "Print",
      experience: "Work experience",
      education: "Education",
      skills: "Skills",
      highlights: "Highlights",
      certifications: "Certifications",
      interests: "Interests",
    },
    experience: [
      {
        title: "Full-stack web developer",
        org: "Danim",
        meta: "Permanent contract · remote · video creation SaaS for real estate",
        period: "Dec 2024 – Nov 2026",
        points: [
          "Online video editor: dynamic forms, timeline, drag and drop, media library and animations (React, Next.js, TypeScript).",
          "Features shipped end to end, from the database to the back office: members and invitations, two-factor authentication (2FA), OAuth connection to social networks, feature flags (tRPC, PostgreSQL, Drizzle ORM).",
          "Playwright end-to-end tests (including 20 sign-up and onboarding scenarios) and GitHub Actions CI/CD: parallel runs and flaky test fixes.",
          "AI applied to development: automated multilingual translation in CI (AWS Bedrock), agent-assisted code review and triage (Claude Code).",
          "R&D team (prototypes and technical explorations), then product team: team development on a Turborepo monorepo, collaborative coding and systematic code review.",
        ],
      },
      {
        title: "Independent developer",
        org: "Freelance",
        meta: "Remote",
        period: "since Sep 2023",
        points: [
          "Web and game projects in TypeScript, from design to release.",
          "Built ghom.fr: Next.js 16 monorepo, three.js 3D scene, PostgreSQL, Prisma and an admin console, deployed on Vercel.",
          "Founded the No Brain No Game studio: tactical games playable in the browser, including RogueKill, a procedurally generated one (TypeScript, PixiJS), designed, built and released on the web and Google Play.",
        ],
      },
      {
        title: "Developer",
        org: "Play Curious",
        meta: "Work-study · Perpignan",
        period: "Jul 2020 – Sep 2023",
        points: [
          "Serious games studio: game, web and mobile development, project management.",
          "Lead developer of CRISPR Crunch, a mobile puzzle game about gene editing: gameplay, UI, animation and mobile integration.",
          "Top contributor to RedMetrics, an open source analytics platform for games: API, PostgreSQL, React dashboard and JavaScript SDK (TypeScript, Express, Docker).",
          "Web games Neuroboost (PixiJS), Sea Rescue (three.js) and Edenred Boat Quest, the latter built in under a month.",
        ],
      },
      {
        title: "Web developer",
        org: "Agence Point Com",
        meta: "Internship · Perpignan",
        period: "May – Jun 2019",
        points: ["PHP back end and WordPress plugin development."],
      },
    ],
    education: [
      {
        title: "Master's degree (M2), Cybersecurity",
        org: "L'Idem, Perpignan",
        meta: "",
        period: "2022 – 2023",
        points: [],
      },
      {
        title: "Master's degree (M1), Project management",
        org: "L'Idem, Perpignan",
        meta: "",
        period: "2021 – 2022",
        points: [],
      },
      {
        title: "Desktop and mobile application designer-developer",
        org: "L'Idem, Perpignan",
        meta: "Graduated",
        period: "2020 – 2021",
        points: [],
      },
      {
        title: "Web and mobile application developer",
        org: "L'Idem, Perpignan",
        meta: "Graduated",
        period: "2019 – 2020",
        points: [],
      },
      {
        title: "Web development & web design",
        org: "L'Idem, Perpignan",
        meta: "",
        period: "2019",
        points: [],
      },
    ],
    skills: [
      { group: "Languages", items: skills.langs },
      { group: "Front end", items: skills.front },
      { group: "Back end", items: skills.back },
      { group: "Testing & CI/CD", items: skills.quality },
      { group: "AI", items: ["Claude Code", "AI agents", "AWS Bedrock"] },
      { group: "Also", items: ["UI / UX", "Game design", "Cybersecurity", "GDPR"] },
    ],
    highlights: [
      "Founder of Les Laboratoires JS (2018): close to 1,000 people on Discord learning JavaScript together.",
      "Open source: Bot.ts, a TypeScript framework for Discord bots, and other npm libraries (@ghom/orm, @ghom/booyah…).",
      "3rd place at Startup Weekend Perpignan (2019).",
    ],
    certifications: [
      "SecNumacadémie (ANSSI): cybersecurity good practices",
      "L'Atelier RGPD (CNIL): GDPR knowledge",
    ],
    interests: ["Music production (FL Studio)", "Graphic design (Adobe suite)"],
  },
};

/** Fichier PDF publié pour une langue (généré par `bun run cv:pdf`). */
export const cvPdfPath = (locale: Locale) => `/cv/camille-ghom-abella-cv-${locale}.pdf`;
