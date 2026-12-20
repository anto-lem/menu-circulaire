import { semainesPubliees } from "@/content/semaines";

export type Banniere = "Maxi" | "Super C" | "IGA" | "Metro" | "Provigo";

export interface BanniereInfo {
  nom: Banniere;
  slug: string;
  /** Groupe propriétaire, cité sans logo ni marque graphique. */
  groupe: string;
}

export const bannieres: BanniereInfo[] = [
  { nom: "Maxi", slug: "maxi", groupe: "Loblaw" },
  { nom: "Super C", slug: "super-c", groupe: "Metro inc." },
  { nom: "IGA", slug: "iga", groupe: "Sobeys" },
  { nom: "Metro", slug: "metro", groupe: "Metro inc." },
  { nom: "Provigo", slug: "provigo", groupe: "Loblaw" },
];

export function banniereParSlug(slug: string): BanniereInfo | undefined {
  return bannieres.find((b) => b.slug === slug);
}

export function slugDeBanniere(nom: Banniere): string {
  return bannieres.find((b) => b.nom === nom)?.slug ?? "";
}

export interface Ligne {
  item: string;
  /** La bannière où l'article est en rabais, ou null s'il reste d'un souper précédent. */
  banniere: Banniere | null;
  price: number;
}

export interface Meal {
  id: string;
  day: string;
  short: string;
  name: string;
  minutes: string;
  photo: string;
  alt: string;
  lines: Ligne[];
  pantry: string[];
  steps: string[];
  /** PHASE 2, À VALIDER PAR UNE PERSONNE QUALIFIÉE AVANT D'AFFICHER.
   *  Allergènes prioritaires (liste de l'ACIA) repérés dans les ingrédients
   *  nommés de cette recette, achats et garde-manger compris. Dérivés par
   *  lecture des ingrédients, jamais validés : ne rien afficher tant que ce
   *  n'est pas fait. Les données restent ici exprès, pour ne pas être à
   *  refaire. Le rappel de lire les étiquettes, lui, reste affiché partout. */
  allergenes: string[];
}

export interface Semaine {
  /** Date du jeudi, AAAA-MM-JJ. Sert d'adresse : /semaine/AAAA-MM-JJ. */
  slug: string;
  /** « du 17 au 23 décembre » */
  label: string;
  start: string;
  end: string;
  people: number;
  meals: Meal[];
}

/** Toutes les semaines, de la plus récente à la plus ancienne. */
export function toutesLesSemaines(): Semaine[] {
  return [...semainesPubliees].sort((a, b) => (a.slug < b.slug ? 1 : a.slug > b.slug ? -1 : 0));
}

/** La semaine en cours : la plus récente publiée. */
export function semaineCourante(): Semaine {
  const liste = toutesLesSemaines();
  if (liste.length === 0) throw new Error("Aucune semaine publiée dans content/semaines.");
  return liste[0];
}

export function semaineParSlug(slug: string): Semaine | undefined {
  return semainesPubliees.find((s) => s.slug === slug);
}

/** La semaine publiée juste avant et juste après celle-ci. */
export function semainesVoisines(slug: string): { precedente?: Semaine; suivante?: Semaine } {
  const liste = toutesLesSemaines();
  const i = liste.findIndex((s) => s.slug === slug);
  if (i === -1) return {};
  return { precedente: liste[i + 1], suivante: i > 0 ? liste[i - 1] : undefined };
}

/** Coût d'un souper : la somme de ses articles en rabais, avant taxes. */
export function prixSouper(meal: Meal): number {
  return arrondi(meal.lines.reduce((t, l) => t + l.price, 0));
}

/** Coût de la semaine : la somme des cinq soupers. */
export function totalSemaine(semaine: Semaine): number {
  return arrondi(semaine.meals.reduce((t, m) => t + prixSouper(m), 0));
}

export function coutParPortion(semaine: Semaine): number {
  return arrondi(totalSemaine(semaine) / (semaine.meals.length * semaine.people));
}

/** Les articles à acheter, avec le soir où ils servent. */
export function lignesAchetees(semaine: Semaine): (Ligne & { banniere: Banniere; day: string })[] {
  return semaine.meals.flatMap((m) =>
    m.lines
      .filter((l): l is Ligne & { banniere: Banniere } => l.banniere !== null)
      .map((l) => ({ ...l, day: m.day })),
  );
}

/** Les bannières utilisées cette semaine, avec leur sous-total. */
export function totauxParBanniere(semaine: Semaine): { nom: Banniere; total: number }[] {
  const lignes = lignesAchetees(semaine);
  return bannieres
    .map((b) => ({
      nom: b.nom,
      total: arrondi(lignes.filter((l) => l.banniere === b.nom).reduce((t, l) => t + l.price, 0)),
    }))
    .filter((b) => b.total > 0);
}

export function totalBanniere(semaine: Semaine, nom: Banniere): number {
  return arrondi(
    lignesAchetees(semaine)
      .filter((l) => l.banniere === nom)
      .reduce((t, l) => t + l.price, 0),
  );
}

/** Les rabais de cette bannière utilisés dans nos recettes, par souper. */
export function soupersAvecBanniere(semaine: Semaine, nom: Banniere): { meal: Meal; lines: Ligne[] }[] {
  return semaine.meals
    .map((meal) => ({ meal, lines: meal.lines.filter((l) => l.banniere === nom) }))
    .filter((x) => x.lines.length > 0);
}

/** « Maxi, Super C et IGA » */
export function listeFr(noms: string[]): string {
  if (noms.length === 0) return "";
  if (noms.length === 1) return noms[0];
  return `${noms.slice(0, -1).join(", ")} et ${noms[noms.length - 1]}`;
}

const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** « mercredi 23 décembre », calculé depuis la date de fin de validité.
 *  Construit en UTC : un Date local décalerait d'un jour à l'ouest de Greenwich. */
export function finValiditeFr(semaine: Semaine): string {
  const [a, m, j] = semaine.end.split("-").map(Number);
  const d = new Date(Date.UTC(a, m - 1, j));
  return `${JOURS[d.getUTCDay()]} ${j} ${MOIS[m - 1]}`;
}

function arrondi(v: number): number {
  return Math.round(v * 100) / 100;
}
