import { describe, expect, test } from "bun:test";
import { canonicalVideoUrl, cleanVideoTitle, parseVideoUrl } from "../video";

const id = "CMgZtPp2WHA";

describe("parseVideoUrl", () => {
  test.each([
    [`https://www.youtube.com/watch?v=${id}&t=12s`, false],
    [`https://youtu.be/${id}?si=abc`, false],
    [`https://www.youtube-nocookie.com/embed/${id}`, false],
    [`https://youtube.com/live/${id}`, false],
    [`https://www.youtube.com/shorts/${id}?feature=share`, true],
    [`  https://m.youtube.com/shorts/${id}  `, true],
  ])("%s", (url, portrait) => {
    expect(parseVideoUrl(url)).toEqual({ id, portrait });
  });

  test.each([
    "",
    "bonjour",
    "https://www.youtube.com/@GhomDev_",
    "https://www.youtube.com/watch?v=court",
    `https://exemple.fr/watch?v=${id}`,
    `https://youtube.com.exemple.fr/shorts/${id}`,
    `javascript:alert("${id}")`,
  ])("refuse %p", (url) => {
    expect(parseVideoUrl(url)).toBeNull();
  });

  test("la forme canonique conserve le format", () => {
    for (const portrait of [true, false])
      expect(parseVideoUrl(canonicalVideoUrl({ id, portrait }))).toEqual({ id, portrait });
  });
});

test("cleanVideoTitle retire hashtags et nom du projet", () => {
  expect(cleanVideoTitle("Les synergies : 210 combinaisons | RogueKill #shorts", "RogueKill")).toBe(
    "Les synergies : 210 combinaisons",
  );
  expect(cleanVideoTitle("RogueKill — Bande-annonce (Android)", "RogueKill")).toBe(
    "Bande-annonce (Android)",
  );
  expect(cleanVideoTitle("RogueKill", "RogueKill")).toBe("RogueKill");
});
