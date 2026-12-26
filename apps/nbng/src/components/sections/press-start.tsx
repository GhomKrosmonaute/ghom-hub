"use client";

import { Button } from "@ghom/ui/components/button";
import { playSfx } from "@ghom/ui/hooks/use-sfx";
import { Play } from "lucide-react";
import { goTo } from "../arcade/stages";

export function PressStart({ label }: { label: string }) {
  return (
    <Button
      size="lg"
      className="mt-10 h-14 px-8 text-lg"
      onClick={() => {
        playSfx("coin");
        goTo("jeux");
      }}
    >
      <Play /> {label}
    </Button>
  );
}
