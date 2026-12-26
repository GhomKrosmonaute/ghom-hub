"use client";

import type { VideoView } from "@ghom/core";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@ghom/ui/components/dialog";
import { playSfx } from "@ghom/ui/hooks/use-sfx";
import { cn } from "@ghom/ui/lib/utils";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export interface VideoLabels {
  heading: string;
  /** Titre de secours, ex. « Vidéo {n} ». */
  untitled: string;
  watch: string;
  previous: string;
  next: string;
  close: string;
  /** Prévient que la lecture passe par YouTube. */
  notice: string;
}

const titleOf = (v: VideoView, i: number, t: VideoLabels) =>
  v.title ?? t.untitled.replace("{n}", String(i + 1));

/** Vignette relayée par l'optimiseur d'images du site : le visiteur ne contacte pas Google. */
const proxied = (id: string, file: string) =>
  `/_next/image?url=${encodeURIComponent(`https://i.ytimg.com/vi/${id}/${file}.jpg`)}&w=384&q=75`;

function Thumbnail({ video }: { video: VideoView }) {
  // « oardefault » est la vignette verticale des Shorts ; elle peut manquer.
  const [fallback, setFallback] = useState(!video.portrait);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // Erreur survenue avant l'hydratation : onError n'a pas été reçu.
    if (img.current?.complete && img.current.naturalWidth === 0) setFallback(true);
  }, []);
  return (
    <img
      ref={img}
      src={proxied(video.id, fallback ? "hqdefault" : "oardefault")}
      alt=""
      loading="lazy"
      onError={() => setFallback(true)}
      className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover/video:scale-105"
    />
  );
}

/**
 * Vidéos de démo : bande de vignettes, puis lecteur dans une fenêtre.
 * `index` est piloté par le parent pour qu'un bouton « Voir la démo » puisse aussi l'ouvrir.
 * Rien n'est chargé depuis YouTube tant que la lecture n'est pas demandée.
 */
export function VideoGallery({
  videos,
  projectName,
  labels: t,
  index,
  onIndexChange,
  className,
}: {
  videos: VideoView[];
  projectName: string;
  labels: VideoLabels;
  index: number | null;
  onIndexChange: (index: number | null) => void;
  className?: string;
}) {
  if (videos.length === 0) return null;
  const current = index === null ? undefined : videos[index];
  const step = (d: number) => {
    playSfx("click");
    onIndexChange(((index ?? 0) + d + videos.length) % videos.length);
  };

  return (
    <section aria-label={t.heading} className={cn("min-w-0", className)}>
      <p className="mb-3 font-mono text-sm font-semibold text-foreground/90">
        {t.heading} ({videos.length})
      </p>
      <ul className="flex snap-x items-start gap-3 overflow-x-auto pb-3 [scrollbar-width:thin]">
        {videos.map((v, i) => (
          <li key={v.id} className={cn("shrink-0 snap-start", v.portrait ? "w-28" : "w-56")}>
            <button
              type="button"
              onClick={() => {
                playSfx("click");
                onIndexChange(i);
              }}
              aria-label={`${t.watch} : ${titleOf(v, i, t)}`}
              className="group/video block w-full text-left outline-none"
            >
              <span
                className={cn(
                  "relative block overflow-hidden border border-white/20 bg-black group-hover/video:border-[var(--glow)] group-focus-visible/video:border-[var(--glow)] group-focus-visible/video:ring-2 group-focus-visible/video:ring-[var(--glow)]",
                  v.portrait ? "aspect-[9/16]" : "aspect-video",
                )}
              >
                <Thumbnail video={v} />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid size-10 place-items-center rounded-full bg-black/75 text-[var(--glow)]">
                    <Play className="size-5 fill-current" />
                  </span>
                </span>
              </span>
              <span className="mt-1.5 line-clamp-3 text-xs leading-snug text-foreground/90">
                {titleOf(v, i, t)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={Boolean(current)} onOpenChange={(o) => !o && onIndexChange(null)}>
        {current && index !== null && (
          <DialogContent
            closeLabel={t.close}
            className={cn(
              "gap-3 p-4 pt-12",
              current.portrait ? "w-fit sm:max-w-fit" : "sm:max-w-4xl",
            )}
          >
            <iframe
              key={current.id}
              src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0&playsinline=1`}
              title={titleOf(current, index, t)}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className={cn(
                "border-0 bg-black",
                current.portrait
                  ? "mx-auto aspect-[9/16] h-[min(70dvh,calc((100vw-4rem)*16/9))]"
                  : "aspect-video w-full",
              )}
            />
            {/* w-0 + min-w-full : un long titre ne doit pas élargir la fenêtre */}
            <div className="flex w-0 min-w-full items-center gap-3">
              <div className="min-w-0 flex-1">
                <DialogTitle className="line-clamp-2 text-sm font-semibold leading-snug">
                  {titleOf(current, index, t)}
                </DialogTitle>
                <DialogDescription className="mt-1 text-xs">
                  {projectName} · {t.notice}
                </DialogDescription>
              </div>
              {videos.length > 1 && (
                <div className="flex shrink-0 items-center gap-1">
                  {(
                    [
                      [-1, t.previous, ChevronLeft],
                      [1, t.next, ChevronRight],
                    ] as const
                  ).map(([d, label, Icon]) => (
                    <button
                      key={d}
                      type="button"
                      aria-label={label}
                      onClick={() => step(d)}
                      className="grid size-10 place-items-center border border-white/20 hover:border-[var(--glow)] hover:text-[var(--glow)]"
                    >
                      <Icon className="size-5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
