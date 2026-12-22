import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Tant que le site est en développement, le domaine public ne montre que la
 * page d'attente. L'adresse vercel.app continue de servir le site complet, ce
 * qui permet de travailler et de vérifier sans rien publier.
 *
 * Next 16 : ce fichier s'appelait `middleware.ts` avant.
 */
const DOMAINES_EN_ATTENTE = new Set(["menuscirculaire.ca", "www.menuscirculaire.ca"]);

const PAGE = "/bientot";

export function proxy(request: NextRequest) {
  // Le port n'appartient pas au nom de domaine : localhost:3000 doit se
  // comparer comme localhost.
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (!DOMAINES_EN_ATTENTE.has(host)) return NextResponse.next();

  // Déjà sur la page d'attente : ne rien réécrire, pour que la requête se
  // termine normalement.
  if (request.nextUrl.pathname === PAGE) return NextResponse.next();

  // Réécriture et non redirection : l'adresse demandée reste affichée, et
  // aucune autre route du site ne devient devinable.
  return NextResponse.rewrite(new URL(PAGE, request.url));
}

export const config = {
  /**
   * Sans `matcher`, le proxy tournerait aussi sur `_next/static`, `_next/image`
   * et les fichiers de `public/`, et la page d'attente perdrait son CSS, ses
   * polices et son favicon. Tout le reste passe par la page d'attente, y
   * compris `/api`.
   */
  matcher: ["/((?!_next/static|_next/image|assets/|favicon\\.svg).*)"],
};
