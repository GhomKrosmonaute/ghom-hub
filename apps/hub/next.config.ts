import path from "node:path";
import type { NextConfig } from "next";

/** Sous-domaines qui mènent à un serveur Discord (domaines rattachés au projet Vercel du hub). */
const DISCORD_INVITES = {
  "neodevs.ghom.fr": "https://discord.gg/3vC2XWK",
  "discord.ghom.fr": "https://discord.gg/kYxDWWQJ8q",
};

const root = path.resolve(process.cwd(), "../..");

// Le .env est partagé à la racine du monorepo : il est chargé par `bun --env-file` (cf. package.json).
const config: NextConfig = {
  // Image Docker autonome ; sur Vercel, le build natif de la plateforme est utilisé.
  output: process.env.VERCEL ? undefined : "standalone",
  outputFileTracingRoot: root,
  transpilePackages: ["@ghom/ui", "@ghom/core", "@ghom/content", "@ghom/db"],
  serverExternalPackages: ["pg", "@prisma/adapter-pg"],
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "nobrainnogame.ghom.fr", pathname: "/covers/**" },
      { protocol: "https", hostname: "ghom.fr", pathname: "/covers/**" },
    ],
  },
  turbopack: { root },
  // Temporaire (307) : une invitation peut changer, le navigateur ne doit pas la mémoriser.
  async redirects() {
    return Object.entries(DISCORD_INVITES).map(([host, destination]) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination,
      permanent: false,
    }));
  },
  // ghom.fr/api/* est servi par l'API (dépôt GhomKrosmonaute/ghom-api, NestJS sur api.ghom.fr).
  // « afterFiles » : les routes statiques du hub (/api/revalidate) gardent la priorité, mais la
  // réécriture passe avant les routes dynamiques ([lang] capterait sinon /api/…).
  async rewrites() {
    const api = process.env.API_ORIGIN ?? "https://api.ghom.fr";
    return {
      beforeFiles: [],
      afterFiles: [{ source: "/api/:path*", destination: `${api}/:path*` }],
      fallback: [],
    };
  },
};

export default config;
