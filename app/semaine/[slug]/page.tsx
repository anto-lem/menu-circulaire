import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Allergenes, Footer, Header, Price, WeekNav } from "@/components/Site";
import { EmailForm, Grocery } from "@/components/Interactive";
import ScrollExpand from "@/components/hx/ScrollExpand";
import { money, site } from "@/lib/data";
import { filAriane, pageMeta } from "@/lib/seo";
import { bannieres, coutParPortion, finValiditeFr, listeFr, prixSouper, semaineParSlug, totalSemaine, totauxParBanniere, toutesLesSemaines } from "@/lib/semaines";

export function generateStaticParams() {
  return toutesLesSemaines().map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const semaine = semaineParSlug(slug);
  if (!semaine) return {};
  const bannieresUtilisees = listeFr(totauxParBanniere(semaine).map((b) => b.nom));
  return pageMeta({
    title: `Idées de soupers ${semaine.label} avec les rabais`,
    description: `${semaine.meals.length} soupers pour ${semaine.people} à ${money(totalSemaine(semaine))} au total, montés avec les rabais de ${bannieresUtilisees}, ${semaine.label}.`,
    path: `/semaine/${semaine.slug}`,
  });
}

export default async function Week({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const semaine = semaineParSlug(slug);
  if (!semaine) notFound();

  const meals = semaine.meals;
  const total = totalSemaine(semaine);

  const jsonLd: unknown[] = meals.map((m) => ({
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: m.name,
    image: `${site.url}${m.photo}`,
    recipeYield: `${semaine.people} portions`,
    recipeIngredient: [...m.lines.map((l) => l.item), ...m.pantry],
    recipeInstructions: m.steps.map((s) => ({ "@type": "HowToStep", text: s })),
    estimatedCost: { "@type": "MonetaryAmount", currency: "CAD", value: prixSouper(m).toFixed(2) },
  }));

  jsonLd.push(
    filAriane([
      { name: "Les semaines", path: "/semaines" },
      { name: `Semaine ${semaine.label}`, path: `/semaine/${semaine.slug}` },
    ]),
  );

  return (
    <>
      <Header current="semaine" />
      <main id="contenu">
        <section className="wrap week-hero">
          <h1 className="h1 h1--data">Idées de soupers {semaine.label}</h1>
          <p className="lead rise-2">
            {meals.length} soupers pour {semaine.people} personnes, montés avec les rabais de la circulaire. Garde-manger
            à compléter. À acheter d'ici le {finValiditeFr(semaine)} : les prix de la circulaire sont valides du jeudi
            au mercredi, et le prix en magasin a le dernier mot.
          </p>
          <div className="rise-3">
            <Price
              value={total}
              label={`en articles en rabais seulement, soit ${money(coutParPortion(semaine))} la portion`}
            />
          </div>
        </section>

        <section className="expand" aria-label="Le souper vedette de la semaine">
          <ScrollExpand
            image={(meals[3] ?? meals[0]).photo}
            alt={(meals[3] ?? meals[0]).alt}
            title={`${meals.length} soupers, ${money(total)} pour la semaine.`}
            body={`Soit ${money(coutParPortion(semaine))} la portion, pour ${semaine.people} personnes.`}
          />
        </section>

        <nav className="daynav" aria-label="Aller à un soir">
          <div className="wrap daynav__in">
            {meals.map((m) => (
              <a key={m.id} href={`#${m.id}`} className="chip">
                {m.day} · {m.short}
              </a>
            ))}
            <a href="#epicerie" className="chip">
              Liste d'épicerie
            </a>
          </div>
        </nav>

        <div className="wrap">
          {meals.map((m, i) => (
            <article key={m.id} id={m.id} className="recipe">
              <div className="recipe__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.photo} alt={m.alt} width={960} height={1200} loading={i === 0 ? "eager" : "lazy"} />
              </div>
              <div className="recipe__body">
                <p className="recipe__day">
                  {m.day} · {m.minutes} · À acheter d&apos;ici le {finValiditeFr(semaine)}
                </p>
                <h2>{m.name}</h2>
                <Price value={prixSouper(m)} label={`pour ${semaine.people}`} />
                <div>
                  <h3>En rabais cette semaine</h3>
                  <ul className="recipe__bill">
                    {m.lines.map((l) => (
                      <li key={l.item}>
                        <span>{l.item}</span>
                        {l.banniere ? <span className="tag">{l.banniere}</span> : <span />}
                        <span>{l.price ? money(l.price) : "déjà acheté"}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Dans le garde-manger</h3>
                  <p className="pantry">{m.pantry.join(" · ")}</p>
                  <Allergenes liste={m.allergenes} />
                </div>
                <div>
                  <h3>Étapes</h3>
                  <ol>
                    {m.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>
          ))}
        </div>

        <section id="epicerie" className="section field-white round-top" aria-labelledby="liste">
          <div className="wrap">
            <div className="section__head">
              <h2 id="liste" className="h2">
                La liste d'épicerie
              </h2>
              <p className="lead">Touche une épicerie pour voir seulement ce que tu achètes là.</p>
            </div>
            <Grocery semaine={semaine} />
            <p className="lead" style={{ marginTop: "2.5rem" }}>
              Les rabais de la semaine, épicerie par épicerie :
            </p>
            <div className="storelinks">
              {bannieres.map((b) => (
                <Link key={b.slug} href={`/epiceries/${b.slug}`} className="chip">
                  {b.nom}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <WeekNav slug={semaine.slug} />

        <section className="section field-butter" aria-labelledby="go">
          <div className="wrap cta">
            <h2 id="go" className="h2">
              Ton plan, ajusté à ton foyer.
            </h2>
            <EmailForm source="semaine" />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
