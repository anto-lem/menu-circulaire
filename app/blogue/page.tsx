import type { Metadata } from "next";
import { Footer, Header } from "@/components/Site";
import { EmailForm } from "@/components/Interactive";
import { ArticleCard } from "@/components/Blogue";
import { site } from "@/lib/data";
import { filAriane, pageMeta } from "@/lib/seo";
import { tousLesArticles } from "@/lib/blogue";

export const metadata: Metadata = pageMeta({
  title: "Blogue : économiser sur l'épicerie et planifier ses soupers",
  description:
    "Nos guides pour repérer les vrais rabais de la circulaire, calculer le coût par portion et planifier des soupers pas chers chaque semaine.",
  path: "/blogue",
});

export default function Blogue() {
  const articles = tousLesArticles();
  const jsonLd = [
    filAriane([{ name: "Blogue", path: "/blogue" }]),
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: `Blogue ${site.name}`,
      url: `${site.url}/blogue`,
      inLanguage: "fr-CA",
      blogPost: articles.map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        url: `${site.url}/blogue/${a.slug}`,
        datePublished: a.date,
        dateModified: a.maj ?? a.date,
      })),
    },
  ];

  return (
    <>
      <Header current="blogue" />
      <main id="contenu">
        <section className="wrap week-hero">
          <h1 className="h1">Le blogue de l'épicerie futée</h1>
          <p className="lead">
            Repérer les vrais rabais, calculer ce que coûte un souper, planifier ta semaine : nos méthodes, sans
            détour.
          </p>
        </section>
        <section className="section" style={{ paddingTop: "1rem" }} aria-label="Tous les articles">
          <div className="wrap bgrid">
            {articles.map((a, i) => (
              <ArticleCard key={a.slug} a={a} eager={i < 2} niveau={2} />
            ))}
          </div>
        </section>
        <section className="section field-butter" aria-labelledby="go">
          <div className="wrap cta">
            <h2 id="go" className="h2">
              Le travail, on le fait pour toi chaque jeudi.
            </h2>
            <EmailForm source="blogue" />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
