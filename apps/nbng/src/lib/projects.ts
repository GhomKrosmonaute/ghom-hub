import {
  type DomainConfig,
  displayHost,
  domainConfigFromEnv,
  KIND_META,
  type Locale,
  localizeProject,
  localizeSiteUrl,
  type Project,
  productRef,
  projectUrl,
  resolveVideos,
  STATUS_META,
  type VideoView,
} from "@ghom/core";

export const domains: DomainConfig = domainConfigFromEnv(process.env);

export const HUB_URL =
  process.env.NEXT_PUBLIC_HUB_URL || `${domains.protocol}://${domains.rootDomain}`;

/** Projet enrichi côté serveur : le client reçoit des URLs déjà résolues. */
export interface ProjectView extends Omit<Project, "translations" | "videos"> {
  videos: VideoView[];
  url: string | null;
  host: string | null;
  ref: string;
  kindLabel: string;
  stock: string;
  tone: "ok" | "warn" | "info" | "dim";
}

/** Jeu prêt à afficher dans la langue demandée (textes, libellés, URL résolue). */
export async function toView(project: Project, locale: Locale): Promise<ProjectView> {
  const url = projectUrl(project, domains);
  const { translations: _, ...localized } = localizeProject(project, locale);
  return {
    ...localized,
    videos: await resolveVideos(project.videos, project.name),
    url,
    host: displayHost(url),
    ref: productRef(project),
    kindLabel: KIND_META[project.kind].label[locale],
    stock: STATUS_META[project.status].stock[locale],
    tone: STATUS_META[project.status].tone,
  };
}

/** URL d'un autre site du hub, dans la même langue (racine nue en français). */
export const withLocale = localizeSiteUrl;
