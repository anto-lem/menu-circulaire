import type { Semaine } from "@/lib/semaines";
import semaine20261217 from "./2026-12-17";

/**
 * Toutes les semaines publiées.
 * Pour publier une nouvelle semaine : ajouter un fichier AAAA-MM-JJ.ts (la date du jeudi)
 * dans ce dossier, puis l'importer et l'ajouter à cette liste. L'ordre n'a pas d'importance,
 * lib/semaines.ts trie de la plus récente à la plus ancienne.
 */
export const semainesPubliees: Semaine[] = [semaine20261217];
