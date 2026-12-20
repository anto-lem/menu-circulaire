import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "@/components/Site";
import { EmailForm } from "@/components/Interactive";
import { site } from "@/lib/data";
import { filAriane, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Qui sommes-nous",
  description:
    "Menus Circulaire transforme les rabais des circulaires du Québec en 5 soupers simples chaque jeudi. Voici qui est derrière le projet.",
  path: "/qui-sommes-nous",
});

export default function Page() {
  const courriel = site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : null;

  return (
    <>
      <Header />
      <main id="contenu" className="wrap page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(filAriane([{ name: "Qui sommes-nous", path: "/qui-sommes-nous" }])),
          }}
        />
        <div className="prose">
          <h1 className="h1">Qui est derrière Menus Circulaire</h1>
          <p className="lead">
            Je m'appelle Antoine Lemieux et j'habite à Québec. Je travaille en marketing numérique depuis environ quatre
            ans. Menus Circulaire est mon projet : un plan de soupers décidé pour toi, pour que manger moins cher ne
            demande pas une heure de planification par semaine.
          </p>

          <h2>Ce qu'on fait</h2>
          <p>
            Chaque jeudi, on lit les circulaires d'épicerie du Québec et on en tire 5 soupers simples. Tu reçois la
            liste d'épicerie par magasin et le coût total. On te dit quoi acheter et comment cuisiner.
          </p>
          <p>On ne livre pas de repas. Tu fais ton épicerie et tu cuisines.</p>

          <h2>D'où viennent les prix</h2>
          <p>
            Les prix viennent des circulaires publiées par les épiceries. Ils sont valides du jeudi au mercredi. Le prix
            en magasin a toujours le dernier mot : vérifie-le avant d'acheter.
          </p>

          <h2>Ce qu'on n'est pas</h2>
          <ul>
            <li>On n'est affilié à aucune épicerie. Les noms et les marques appartiennent à leurs propriétaires.</li>
            <li>On ne donne pas de conseils de santé et on ne promet aucune perte de poids.</li>
            <li>
              Un plan ne remplace jamais la lecture des étiquettes. Si tu as une allergie, lis toujours l'étiquette de
              chaque produit.
            </li>
          </ul>

          <h2>Nous écrire</h2>
          <p>
            Une question, une idée, une erreur de prix ?{courriel ? <> Écris à {courriel}.</> : null} Pour savoir ce
            qu'on fait de tes renseignements, lis la{" "}
            <Link href="/confidentialite" className="link-inline">
              politique de confidentialité
            </Link>
            .
          </p>
        </div>
      </main>

      <section className="section field-butter" aria-labelledby="go">
        <div className="wrap cta">
          <h2 id="go" className="h2">
            Ton premier plan arrive jeudi.
          </h2>
          <EmailForm source="qui-sommes-nous" />
        </div>
      </section>
      <Footer />
    </>
  );
}
