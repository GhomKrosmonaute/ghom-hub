"use client";

import { Button } from "@ghom/ui/components/button";
import { VideoGallery } from "@ghom/ui/cyber/video-gallery";
import { playSfx } from "@ghom/ui/hooks/use-sfx";
import { cn } from "@ghom/ui/lib/utils";
import { Code2, Play, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import type { ProjectView } from "@/lib/projects";
import { addScore } from "../arcade/score";
import { isTyping } from "../arcade/stages";
import { PixelSprite } from "./pixel-sprite";

/** Écran de sélection façon borne : liste de cartouches (bande sur mobile) + fiche du jeu. */
export function GameSelect({ games }: { games: ProjectView[] }) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const [video, setVideo] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const section = useRef<HTMLElement>(null);
  const inView = useRef(false);
  const game = games[index];

  const select = (i: number) => {
    const next = (i + games.length) % games.length;
    if (next === index) return;
    playSfx("hover");
    addScore(50);
    setVideo(null);
    setIndex(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest", inline: "center" });
  };

  // Navigation au clavier quand l'écran de sélection est visible
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = Boolean(e?.isIntersecting);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView.current || isTyping(e) || video !== null) return;
      // ↑ ↓ font défiler la page, sauf quand le focus est dans la liste.
      const inList = Boolean(list.current?.contains(e.target as Node));
      if (e.key === "ArrowRight" || (inList && e.key === "ArrowDown")) {
        e.preventDefault();
        select(index + 1);
      } else if (e.key === "ArrowLeft" || (inList && e.key === "ArrowUp")) {
        e.preventDefault();
        select(index - 1);
      } else if (e.key === "Enter" && e.target === document.body && game?.url && game.playable) {
        playSfx("coin");
        window.open(game.url, "_blank", "noopener");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  });

  if (!game) {
    return (
      <section
        id="jeux"
        className="scroll-mt-14 border-t border-white/10 bg-background/95 px-5 py-16 md:px-10 md:py-20 lg:px-20"
      >
        <p className="pixel-font text-center text-muted-foreground">{t.games.empty}</p>
      </section>
    );
  }

  const playable = Boolean(game.url) && game.playable;

  return (
    <section
      ref={section}
      id="jeux"
      className="relative scroll-mt-14 border-t border-white/10 bg-background/95 px-5 py-16 md:px-10 md:py-20 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <p className="pixel-font text-sm text-neon-2">{t.games.stage}</p>
            <h2 className="extrude-sm mt-1 font-display text-3xl uppercase md:text-5xl">
              {t.games.title}
            </h2>
          </div>
          <p className="pixel-font hidden text-sm text-muted-foreground lg:block">{t.games.keys}</p>
        </header>

        <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-start">
          {/* Cartouches */}
          <ol
            ref={list}
            aria-label={t.games.aria}
            className="-mx-5 flex min-w-0 snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:thin] md:-mx-10 md:px-10 lg:mx-0 lg:sticky lg:top-20 lg:flex-col lg:overflow-visible lg:p-0"
          >
            {games.map((g, i) => {
              const on = i === index;
              return (
                <li key={g.id} className="w-60 shrink-0 snap-center lg:w-full">
                  <button
                    type="button"
                    aria-current={on}
                    onClick={() => select(i)}
                    style={{ "--glow": g.accent } as React.CSSProperties}
                    className={cn(
                      "flex h-full w-full items-center gap-3 border-2 bg-card p-3 text-left transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[var(--glow)]",
                      on
                        ? "border-[var(--glow)] bg-[color-mix(in_oklab,var(--glow)_14%,var(--card))]"
                        : "border-white/20 hover:border-white/50",
                    )}
                  >
                    <PixelSprite seed={g.slug} color={g.accent} className="size-10 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base leading-tight uppercase">
                        {g.name}
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                        {g.genre}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Fiche */}
          <article
            key={game.id}
            style={{ "--glow": game.accent } as React.CSSProperties}
            className="min-w-0 overflow-hidden rounded-2xl border-2 border-[var(--glow)] bg-card"
          >
            <div className="relative grid aspect-[2/1] max-h-[36vh] w-full place-items-center overflow-hidden border-b-2 border-[var(--glow)]/40 [animation:crt-on_.45s_ease-out]">
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 60%, color-mix(in oklab, ${game.accent} 35%, transparent), transparent 60%)`,
                }}
              />
              {game.coverUrl ? (
                // biome-ignore lint/performance/noImgElement: visuels externes
                <img
                  src={game.coverUrl}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <PixelSprite
                  seed={game.slug}
                  color={game.accent}
                  className="relative h-[62%] w-auto"
                />
              )}
            </div>

            <div className="p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <h3 className="font-display text-2xl leading-tight uppercase text-[var(--glow)] md:text-4xl">
                    {game.name}
                  </h3>
                  <span className="pixel-font bg-[var(--glow)] px-2 py-0.5 text-xs font-semibold text-black">
                    {game.stock}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 max-sm:w-full">
                  {playable ? (
                    <Button asChild size="lg" className="max-sm:flex-1">
                      <a
                        href={game.url!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => playSfx("coin")}
                      >
                        <Play /> {t.games.play}
                      </a>
                    </Button>
                  ) : (
                    <Button size="lg" variant="outline" disabled className="max-sm:flex-1">
                      {t.games.soon}
                    </Button>
                  )}
                  {game.videos.length > 0 && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="max-sm:flex-1"
                      onClick={() => {
                        playSfx("click");
                        setVideo(0);
                      }}
                    >
                      <Video /> {t.video.watch}
                    </Button>
                  )}
                </div>
              </div>

              <p className="mt-4 text-lg leading-snug font-semibold md:text-xl">{game.tagline}</p>
              <p className="mt-3 max-w-[70ch] leading-relaxed text-foreground/90">
                {game.description}
              </p>

              <VideoGallery
                videos={game.videos}
                projectName={game.name}
                labels={t.video}
                index={video}
                onIndexChange={setVideo}
                className="mt-6"
              />

              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-5 lg:grid-cols-4">
                {[
                  [t.games.genre, game.genre ?? "—"],
                  [t.games.players, game.players ?? "—"],
                  [t.games.platforms, game.platforms.join(", ") || "—"],
                  [t.games.release, String(game.year)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-muted-foreground">{k}</dt>
                    <dd className="mt-0.5">{v}</dd>
                  </div>
                ))}
              </dl>
              {game.repoUrl && (
                <a
                  href={game.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-[var(--glow)]"
                >
                  <Code2 className="size-4" /> {t.games.source}
                </a>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
