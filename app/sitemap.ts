import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { semaineCourante } from "@/lib/semaines";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    `/semaine/${semaineCourante().slug}`,
    "/comment-ca-marche",
    "/prix",
    "/sources-et-avertissement",
    "/confidentialite",
    "/conditions",
  ].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date("2026-12-16") }));
}
