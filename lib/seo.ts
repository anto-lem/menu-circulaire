import type { Metadata } from "next";
import { site } from "./data";

/** L'image de partage par défaut, 1200 x 630. */
const cover = "/assets/cover.jpg";

export interface PageMeta {
  title: string;
  description: string;
  /** Chemin de la page, barre oblique comprise : « / », « /prix ». Sert de canonique. */
  path: string;
  /** Titre complet, sans le gabarit « · Menus Circulaire ». */
  absolu?: boolean;
  image?: string;
}

export function pageMeta({ title, description, path, absolu = false, image = cover }: PageMeta): Metadata {
  return {
    title: absolu ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_CA",
      siteName: site.name,
      title: absolu ? title : `${title} · ${site.name}`,
      description,
      url: path,
      images: [image],
    },
  };
}

/** Fil d'Ariane JSON-LD. L'accueil est ajouté en tête. */
export function filAriane(items: { name: string; path: string }[]) {
  const all = [{ name: "Accueil", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
