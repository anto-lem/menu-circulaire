import type { Article } from "@/lib/blogue";
import vraiRabais from "./vrai-rabais-circulaire";
import coutParPortion from "./cout-par-portion";
import planifier from "./planifier-soupers";
import quandSortent from "./quand-sortent-circulaires";
import soupersPasChers from "./soupers-pas-chers";

/**
 * Tous les articles publiés.
 * Pour publier un article : créer un fichier dans ce dossier (voir un article existant),
 * l'importer ici et l'ajouter à la liste. La page, le sitemap et les données
 * structurées se mettent à jour tout seuls.
 */
export const articlesPublies: Article[] = [vraiRabais, coutParPortion, planifier, quandSortent, soupersPasChers];
