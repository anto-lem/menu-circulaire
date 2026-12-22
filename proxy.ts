import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Tant que le site est en développement, le domaine public ne montre que la
 * page d'attente. L'adresse vercel.app continue de servir le site complet, ce
 * qui permet de travailler et de vérifier sans rien publier.
 *
 * Next 16 : ce fichier s'appelait `middleware.ts` avant.
 */
const DOMAINES_EN_ATTENTE = new Set([
  "menucirculaire.ca",
  "www.menucirculaire.ca",
  // Les variantes avec « s » restent reconnues : le nom de la marque en porte
  // un, et une faute de frappe courante ne doit pas laisser voir le site.
  "menuscirculaire.ca",
  "www.menuscirculaire.ca",
]);

const PAGE = "/bientot";

/** Sur le domaine public, le site est en développement : rien ne doit être
 *  exploré ni indexé. La page d'attente porte déjà noindex, mais un robots.txt
 *  réécrit en HTML se lirait comme « tout est permis », alors autant le dire
 *  franchement. Le robots.txt complet de app/robots.ts reste servi sur
 *  l'adresse vercel.app. Aucun sitemap n'est annoncé ici : il n'y a rien à
 *  explorer tant que le site n'est pas lancé. */
const ROBOTS_EN_ATTENTE = "User-agent: *\nDisallow: /\n";

export function proxy(request: NextRequest) {
  // Le port n'appartient pas au nom de domaine : localhost:3000 doit se
  // comparer comme localhost.
  const host = (request.headers.get("host") ?? "").toLowerCase().split(":")[0];
  if (!DOMAINES_EN_ATTENTE.has(host)) return NextResponse.next();

  // Déjà sur la page d'attente : ne rien réécrire, pour que la requête se
  // termine normalement.
  if (request.nextUrl.pathname === PAGE) return NextResponse.next();

  if (request.nextUrl.pathname === "/robots.txt") {
    return new NextResponse(ROBOTS_EN_ATTENTE, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        // Courte durée : au lancement, le robots.txt permissif doit reprendre
        // sa place sans attendre l'expiration d'un cache.
        "cache-control": "public, max-age=0, must-revalidate",
      },
    });
  }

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
