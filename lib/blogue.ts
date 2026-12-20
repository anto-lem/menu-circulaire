import { articlesPublies } from "@/content/blogue";
import { money } from "./data";
import { prixSouper, semaineCourante } from "./semaines";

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

/** Remplace les valeurs calculées dans le texte d'un article.
 *  `{{total:lundi}}` donne le coût du souper, `{{portion:lundi}}` son coût par
 *  portion, tous deux tirés de content/semaines. Taper ces chiffres à la main,
 *  c'est accepter qu'ils deviennent faux au prochain changement de prix. */
export function chiffres(x: string): string {
  if (!x.includes("{{")) return x;
  const semaine = semaineCourante();
  return x.replace(/\{\{(total|portion):([a-z-]+)\}\}/g, (_tout, quoi: string, id: string) => {
    const meal = semaine.meals.find((m) => m.id === id);
    if (!meal) return "";
    const total = prixSouper(meal);
    return money(quoi === "total" ? total : Math.round((total / semaine.people) * 100) / 100);
  });
}

/** Texte brut d'un bloc, sans la syntaxe des liens et du gras. */
export function texteBrut(x: string): string {
  return chiffres(x)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}
