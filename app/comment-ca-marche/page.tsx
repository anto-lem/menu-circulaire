import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, Steps } from "@/components/Site";
import { RisingFramesLazy as RisingFrames } from "@/components/hx/Lazy";
import { semaineCourante } from "@/lib/semaines";
import { EmailForm } from "@/components/Interactive";
import { faq } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Comment on transforme la circulaire en soupers",
  description:
    "Le mardi, on lit les circulaires. Le jeudi, tu reçois 5 soupers adaptés à ton foyer, avec la liste d'épicerie par magasin.",
  path: "/comment-ca-marche",
});

export default function How() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <Header current="comment" />
      <main id="contenu">
        <section className="wrap week-hero">
          <h1 className="h1 rise">De la circulaire à tes soupers</h1>
          <p className="lead rise-2">Trois jours, une seule chose à faire de ton côté : aller à l'épicerie avec ta liste.</p>
        </section>
        <section className="rising round-top" aria-labelledby="semaine-images">
          <h2 id="semaine-images" className="sr-only">
            La semaine en images : de la circulaire au souper
          </h2>
          <div className="hx-slot hx-slot--rising">
          <RisingFrames
            pictures={semaineCourante().meals.map((m) => ({ src: m.photo }))}
            words={["Mardi : la circulaire", "Mercredi : tes soupers", "Jeudi : ton plan", "Puis l’épicerie"]}
            label="La semaine en images : de la circulaire au souper"
          />
          </div>
        </section>
        <section className="section field-sage">
          <div className="wrap">
            <Steps />
          </div>
        </section>
        <section className="section">
          <div className="wrap prose">
            <h2 className="h2">Ce qu'on regarde pour choisir tes soupers</h2>
            <ul>
              <li>Les vrais rabais : on compare au prix habituel, pas seulement au pourcentage affiché.</li>
              <li>Ton foyer : nombre de personnes, nombre de soupers, temps le soir.</li>
              <li>Tes restrictions : allergies, aliments détestés et, avec Sur mesure, ton régime.</li>
              <li>Les restes : un sac de patates acheté lundi sert encore mardi et vendredi.</li>
            </ul>
            <p>
              <Link href="/sources-et-avertissement" className="link">
                D'où viennent les prix
              </Link>
            </p>
            <p>
              <Link href="/blogue/planifier-soupers-semaine-circulaire" className="link">
                Notre méthode pour planifier tes soupers avec la circulaire
              </Link>
            </p>
          </div>
        </section>
        <section className="section field-white" aria-labelledby="questions">
          <div className="wrap faqgrid">
            <div className="faqgrid__intro">
              <h2 id="questions" className="h2">
                Tes questions
              </h2>
              <p className="lead">
                Une question qui n'est pas là? Écris-nous, on répond et on l'ajoute.
              </p>
            </div>
            <div className="faq">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="section field-butter">
          <div className="wrap cta">
            <h2 className="h2">Prêt pour jeudi?</h2>
            <EmailForm source="comment" />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
