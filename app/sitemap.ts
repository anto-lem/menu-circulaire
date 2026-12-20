import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { bannieres, semaineCourante, toutesLesSemaines } from "@/lib/semaines";
import { tousLesArticles } from "@/lib/blogue";

/** Dernière révision des pages qui ne changent pas d'une semaine à l'autre. */
const statiques = "2026-12-16";

export default function sitemap(): MetadataRoute.Sitemap {
  const semaines = toutesLesSemaines();
  const courante = semaineCourante();
  const url = (p: string, d: string) => ({ url: `${site.url}${p}`, lastModified: new Date(d) });

  return [
    url("/", courante.start),
    url("/semaines", courante.start),
    ...semaines.map((s) => url(`/semaine/${s.slug}`, s.start)),
    ...bannieres.map((b) => url(`/epiceries/${b.slug}`, courante.start)),
    url("/blogue", tousLesArticles()[0]?.date ?? statiques),
    ...tousLesArticles().map((a) => url(`/blogue/${a.slug}`, a.maj ?? a.date)),
    url("/comment-ca-marche", statiques),
    url("/qui-sommes-nous", "2026-12-20"),
    url("/prix", statiques),
    url("/sources-et-avertissement", statiques),
    url("/confidentialite", "2026-12-20"),
    url("/conditions", statiques),
  ];
}
