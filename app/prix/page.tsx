import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Site";
import LightRays from "@/components/hx/LightRaysLazy";
import { palette, plans } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Prix et forfaits",
  description:
    "Menu public gratuit chaque jeudi. Plan personnalisé Essentiel à 35 $ par an, ou Sur mesure pour les régimes et les familles qui mangent différemment.",
  path: "/prix",
});

export default function Prix() {
  return (
    <>
      <Header current="prix" />
      <main id="contenu">
        <section className="cta-light prix-hero">
          <div className="cta-light__bg" aria-hidden="true">
            <LightRays background={palette.blush} />
          </div>
          <div className="wrap week-hero">
            <h1 className="h1">Des forfaits légers comme ta facture</h1>
          <p className="lead rise-2">
            Pendant le lancement, le plan personnalisé est offert. Les 500 premiers abonnés gardent ensuite l'Essentiel
            à 29 $ par an.
          </p>
          </div>
        </section>
        <section className="section" style={{ paddingTop: "1rem" }}>
          <div className="wrap">
            <div className="plans">
              {plans.map((p) => (
                <article key={p.id} className={`plan${p.featured ? " plan--featured" : ""}`}>
                  {p.aVenir ? <span className="plan__badge plan__badge--avenir">À venir</span> : null}
                  {p.featured ? <span className="plan__badge">Recommandé</span> : null}
                  <h2 className="plan__name">{p.name}</h2>
                  <div>
                    <p className="plan__price">{p.price}</p>
                    <p className="plan__sub">{p.sub}</p>
                  </div>
                  <p>{p.pitch}</p>
                  <ul>
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                  {p.aVenir ? (
                    <p className="plan__avenir">Disponible bientôt. Reçois d'abord ton plan gratuit.</p>
                  ) : (
                    <Link href="/inscription" className={`btn${p.featured ? "" : " btn--ghost"}`}>
                      {p.id === "gratuit" ? "Recevoir le menu gratuit" : "Commencer gratuitement"}
                    </Link>
                  )}
                </article>
              ))}
            </div>
            <div className="prose" style={{ marginTop: "3rem" }}>
              <p>Prix en dollars canadiens, taxes en sus. 14 jours d'essai, annulation en tout temps.</p>
              <p className="note">
                Lis toujours l'étiquette de chaque produit avant de l'acheter ou de le cuisiner.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
