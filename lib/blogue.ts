import { articlesPublies } from "@/content/blogue";

/**
 * Un article est une suite de blocs. Dans le texte d'un bloc :
 * **gras** et [libellé](/chemin) sont reconnus, rien d'autre.
 */
export type Bloc =
  | { t: "p"; x: string }
  | { t: "h2"; x: string; id?: string }
  | { t: "h3"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "note"; x: string }
  /** Les soupers de la semaine en cours, tirés de content/semaines : se met à jour chaque jeudi. */
  | { t: "semaine" };

export interface Article {
  slug: string;
  /** Titre SEO (balise title et données structurées), 60 caractères environ. */
  title: string;
  /** Titre affiché, plus court, pour tenir sur deux lignes. */
  h1: string;
  /** Meta description, 150 caractères environ. */
  description: string;
  /** Le mot-clé principal visé, pour mémoire. Pas affiché. */
  motCle: string;
  categorie: "Guides" | "Économiser" | "Planifier";
  /** AAAA-MM-JJ */
  date: string;
  maj?: string;
  minutes: number;
  image: string;
  imageAlt: string;
  /** Une phrase sous le titre et dans la liste du blogue. */
  chapeau: string;
  blocs: Bloc[];
  faq?: { q: string; a: string }[];
  /** Slugs d'articles liés, affichés en fin d'article. */
  lies?: string[];
}

export function tousLesArticles(): Article[] {
  return [...articlesPublies].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

export function articleParSlug(slug: string): Article | undefined {
  return articlesPublies.find((a) => a.slug === slug);
}

export function dateFr(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const mois = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  return `${d}${d === 1 ? "er" : ""} ${mois[m - 1]} ${y}`;
}

/** Texte brut d'un bloc, sans la syntaxe des liens et du gras. */
export function texteBrut(x: string): string {
  return x.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}
