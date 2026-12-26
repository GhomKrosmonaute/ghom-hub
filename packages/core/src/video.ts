/**
 * Vidéos de démo d'un projet : on stocke des URL YouTube normalisées.
 * Le format vient de l'URL elle-même : /shorts/ = vertical, /watch = horizontal.
 */
export interface VideoRef {
  id: string;
  portrait: boolean;
}

/** Vidéo prête à afficher ; `title` est null si YouTube n'a pas répondu. */
export interface VideoView extends VideoRef {
  title: string | null;
}

const ID = /^[\w-]{11}$/;
const HOSTS = new Set([
  "youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
]);

/** Accepte les liens watch, youtu.be, shorts, embed et live ; null si ce n'est pas une vidéo YouTube. */
export function parseVideoUrl(input: string): VideoRef | null {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = url.hostname.replace(/^www\./, "");
  const [first = "", second = ""] = url.pathname.split("/").filter(Boolean);

  let id = "";
  if (host === "youtu.be") id = first;
  else if (HOSTS.has(host)) {
    if (first === "watch") id = url.searchParams.get("v") ?? "";
    else if (["shorts", "embed", "live"].includes(first)) id = second;
  }
  return ID.test(id) ? { id, portrait: host !== "youtu.be" && first === "shorts" } : null;
}

export function canonicalVideoUrl({ id, portrait }: VideoRef): string {
  return `https://www.youtube.com/${portrait ? "shorts/" : "watch?v="}${id}`;
}

/** « Les synergies | RogueKill #shorts » → « Les synergies » (le nom du projet est déjà affiché). */
export function cleanVideoTitle(title: string, projectName: string): string {
  const name = projectName.toLowerCase();
  const parts = title
    .replace(/(^|\s)#[\p{L}\d_]+/gu, "")
    .split(/\s+[|—–-]\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.filter((p) => p.toLowerCase() !== name).join(" · ") || title.trim();
}

async function fetchTitle(ref: VideoRef): Promise<string | null> {
  try {
    const url = encodeURIComponent(canonicalVideoUrl(ref));
    const res = await fetch(`https://www.youtube.com/oembed?url=${url}&format=json`, {
      signal: AbortSignal.timeout(3000),
      // Cache de données de Next : un appel par vidéo et par jour.
      next: { revalidate: 86_400 },
    } as RequestInit);
    if (!res.ok) return null;
    const { title } = (await res.json()) as { title?: unknown };
    return typeof title === "string" ? title : null;
  } catch {
    return null;
  }
}

/** URL stockées → vidéos affichables, titres lus sur YouTube (côté serveur). */
export async function resolveVideos(urls: string[], projectName: string): Promise<VideoView[]> {
  const refs = urls.map(parseVideoUrl).filter((v) => v !== null);
  return Promise.all(
    refs.map(async (ref) => {
      const title = await fetchTitle(ref);
      return { ...ref, title: title && cleanVideoTitle(title, projectName) };
    }),
  );
}
