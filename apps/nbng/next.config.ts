import path from "node:path";
import type { NextConfig } from "next";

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
  // Vignettes YouTube relayées par le site : aucun appel à Google avant la lecture.
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }] },
  turbopack: { root },
};

export default config;
