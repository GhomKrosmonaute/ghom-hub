import { FUNDING_URLS, legalUi } from "@ghom/content";
import { localizePath } from "@ghom/core";
import { getProjects } from "@ghom/db";
import Link from "next/link";
import { ArcadeShell } from "@/components/arcade/arcade-shell";
import { GameSelect } from "@/components/sections/game-select";
import { Hero } from "@/components/sections/hero";
import { InsertCoin } from "@/components/sections/insert-coin";
import { Studio } from "@/components/sections/studio";
import { getDictionary, getLocale } from "@/i18n/server";
import { domains, HUB_URL, toView, withLocale } from "@/lib/projects";

export const revalidate = 60;

export default async function StudioPage() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const { data } = await getProjects("STUDIO");
  const games = await Promise.all(data.map((p) => toView(p, locale)));
  const hubUrl = withLocale(HUB_URL, locale);

  return (
    <ArcadeShell hubUrl={hubUrl} games={games} rootDomain={domains.rootDomain}>
      <main className="relative z-10">
        <Hero gameCount={games.length} />
        <GameSelect games={games} />
        <Studio
          hubUrl={hubUrl}
          stats={[
            { label: t.studio.stats.games, value: games.length },
            {
              label: t.studio.stats.playable,
              value: games.filter((g) => g.playable).length,
            },
            {
              label: t.studio.stats.inDev,
              value: games.filter((g) => !g.playable && g.status !== "ARCHIVED").length,
            },
            { label: t.studio.stats.brain, value: 1 },
          ]}
        />
        <InsertCoin />
        <footer className="pixel-font border-t border-white/10 bg-background px-5 py-10 text-center text-sm leading-loose text-muted-foreground">
          NO BRAIN NO GAME · {t.footer.by}{" "}
          <a href={hubUrl} className="text-[#00f0ff] hover:underline">
            GHOM.FR
          </a>
          {" · "}
          <a
            href={FUNDING_URLS.studio}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-2 hover:underline"
          >
            {t.footer.support}
          </a>
          {" · "}
          <Link
            href={localizePath(locale, "/legal-notice")}
            className="hover:text-foreground hover:underline"
          >
            {legalUi[locale]["legal-notice"].toUpperCase()}
          </Link>
          {" · "}
          <Link
            href={localizePath(locale, "/terms")}
            className="hover:text-foreground hover:underline"
          >
            {legalUi[locale].terms.toUpperCase()}
          </Link>
          {" · "}
          <Link
            href={localizePath(locale, "/privacy")}
            className="hover:text-foreground hover:underline"
          >
            {legalUi[locale].privacy.toUpperCase()}
          </Link>
        </footer>
      </main>
    </ArcadeShell>
  );
}
