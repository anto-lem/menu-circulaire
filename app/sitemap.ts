import type { MetadataRoute } from "next";
import { site, week } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", `/semaine/${week.slug}`, "/comment-ca-marche", "/prix", "/sources-et-avertissement", "/confidentialite", "/conditions"].map(
    (p) => ({ url: `${site.url}${p}`, lastModified: new Date("2026-12-16") }),
  );
}
