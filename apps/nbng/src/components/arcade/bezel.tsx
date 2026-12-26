"use client";

import { LocaleSwitch } from "@ghom/ui/cyber/locale-switch";
import { SfxToggle } from "@ghom/ui/cyber/sfx-toggle";
import { playSfx } from "@ghom/ui/hooks/use-sfx";
import { cn } from "@ghom/ui/lib/utils";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { useArcade } from "./score";
import { goTo, STAGES } from "./stages";

const pad = (n: number, l = 6) => String(n).padStart(l, "0");

/**
 * Barre de borne d'arcade : navigation, score, langue et son. Fond opaque : le contenu
 * défile dessous sans jamais se mélanger aux compteurs.
 */
export function Bezel({ hubUrl, rootDomain }: { hubUrl: string; rootDomain: string }) {
  const { t, locale } = useI18n();
  const { score, hiScore, credits } = useArcade();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["start", ...STAGES.map((s) => s.id)]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  const counters = [
    { label: "1UP", value: pad(score) },
    { label: "HI-SCORE", value: pad(hiScore) },
    { label: t.bezel.credit, value: pad(credits, 2) },
  ];

  return (
    <header className="pixel-font fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-6 border-b-2 border-neon-1/40 bg-background px-5 text-sm md:px-10">
      <button
        type="button"
        onClick={() => {
          playSfx("click");
          goTo("start");
        }}
        className="font-display text-base whitespace-nowrap uppercase text-neon-1"
      >
        No Brain No Game
      </button>

      <nav aria-label={t.stages.aria} className="hidden items-center gap-1 md:flex">
        {STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-current={active === s.id ? "true" : undefined}
            onClick={() => {
              playSfx("click");
              goTo(s.id);
            }}
            className={cn(
              "border-b-2 px-3 py-2 transition-colors",
              active === s.id
                ? "border-neon-1 text-neon-1"
                : "border-transparent text-foreground/85 hover:text-neon-1",
            )}
          >
            {t.stages[s.id]}
          </button>
        ))}
      </nav>

      <dl aria-hidden className="ml-auto hidden gap-5 text-xs xl:flex">
        {counters.map((c) => (
          <div key={c.label} className="flex gap-2">
            <dt className="text-neon-2">{c.label}</dt>
            <dd className="tabular-nums">{c.value}</dd>
          </div>
        ))}
      </dl>

      <div className="ml-auto flex items-center gap-4 xl:ml-0">
        <a
          href={hubUrl}
          className="hidden text-foreground/85 transition-colors hover:text-[#00f0ff] sm:inline"
        >
          ghom.fr
        </a>
        <LocaleSwitch
          locale={locale}
          rootDomain={rootDomain}
          label={t.bezel.language}
          className="pixel-font text-sm tracking-normal"
        />
        <SfxToggle className="pixel-font text-xs tracking-normal max-sm:[font-size:0]" />
      </div>
    </header>
  );
}
