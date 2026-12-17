import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, Price } from "@/components/Site";
import { EmailForm } from "@/components/Interactive";
import { money } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { coutParPortion, semaineCourante, totalSemaine, toutesLesSemaines } from "@/lib/semaines";

export const metadata: Metadata = pageMeta({
  title: "Toutes les semaines de menus publiées",
  description:
    "Chaque semaine de soupers déjà publiée, de la plus récente à la plus ancienne, avec le coût total et le coût par portion.",
  path: "/semaines",
});

export default function Semaines() {
  const semaines = toutesLesSemaines();
  const courante = semaineCourante();

  return (
    <>
      <Header current="semaines" />
      <main id="contenu">
        <section className="wrap week-hero">
          <h1 className="h1 rise">Les semaines déjà publiées</h1>
          <p className="lead rise-2">
            De la plus récente à la plus ancienne. Les prix de chaque semaine sont ceux de sa circulaire, du jeudi au
            mercredi suivant.
          </p>
        </section>

        <section className="section" style={{ paddingTop: "1rem" }}>
          <div className="wrap">
            <ul className="weeks">
              {semaines.map((s) => (
                <li key={s.slug} className={`weeks__item${s.slug === courante.slug ? " weeks__item--now" : ""}`}>
                  <ul className="weeks__shots">
                    {s.meals.map((m) => (
                      <li key={m.id}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={m.photo} alt="" width={960} height={1200} loading="lazy" />
                      </li>
                    ))}
                  </ul>
                  <div className="weeks__body">
                    <h2 className="weeks__name">
                      {s.slug === courante.slug ? "Semaine en cours · " : "Semaine "}
                      {s.label}
                    </h2>
                    <p className="weeks__meals">{s.meals.map((m) => m.short).join(" · ")}</p>
                  </div>
                  <div className="weeks__side">
                    <Price value={totalSemaine(s)} label={`${money(coutParPortion(s))} la portion`} />
                    <Link href={`/semaine/${s.slug}`} className="link">
                      Voir les {s.meals.length} soupers
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section field-butter" aria-labelledby="go">
          <div className="wrap cta">
            <h2 id="go" className="h2">
              La prochaine semaine arrive jeudi.
            </h2>
            <EmailForm source="semaines" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
