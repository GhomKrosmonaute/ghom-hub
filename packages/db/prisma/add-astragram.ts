import path from "node:path";
import { config } from "dotenv";

config({ path: path.resolve(import.meta.dirname, "../../../.env"), quiet: true });

const { getPrisma } = await import("../src/client");
const prisma = getPrisma();

const project = {
  slug: "astragram",
  name: "Astragram",
  tagline: "Un Instagram éthique où tout est contrôlé par Jev, pensé pour les seniors.",
  description:
    "Fil infini de posts et de vidéos où chaque contenu passe par les filtres de sécurité Jev avant d'être affiché : pas d'arnaque, pas de publicité, pas de lien. On choisit librement ce qu'on veut voir, sans algorithme évolutif ni compte : tout reste en local sur l'appareil.",
  owner: "PERSONAL" as const,
  kind: "WEB_APP" as const,
  status: "BETA" as const,
  subdomain: null,
  externalUrl: "https://astragram.vercel.app",
  repoUrl: null,
  coverUrl: "https://ghom.fr/covers/astragram.webp",
  videos: [],
  accent: "#19c3b3",
  tags: ["réseau social", "seniors", "anti-arnaque", "modération"],
  stack: ["React", "Vite", "TypeScript", "Vercel Functions", "IndexedDB", "Jev"],
  featured: false,
  published: true,
  playable: false,
  year: 2026,
  translations: {
    en: {
      tagline: "An ethical Instagram where everything is checked by Jev, built for seniors.",
      description:
        "An endless feed of posts and videos where every item goes through Jev's safety filters before it is shown: no scams, no ads, no links. You choose freely what you want to see, with no evolving algorithm and no account: everything stays on the device.",
      tags: ["social network", "seniors", "anti-scam", "moderation"],
    },
  },
};

const max = await prisma.project.aggregate({ _max: { sortOrder: true } });
await prisma.project.upsert({
  where: { slug: project.slug },
  create: { ...project, sortOrder: (max._max.sortOrder ?? 0) + 1 },
  update: project,
});
console.log("✔ Astragram synchronisé");
await prisma.$disconnect();
