import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer, Header, Price } from "@/components/Site";
import { EmailForm, Grocery } from "@/components/Interactive";
import { meals, money, site, week } from "@/lib/data";

export function generateStaticParams() {
  return [{ slug: week.slug }];
}

export const dynamicParams = false;

export const metadata: Metadata = {
  title: `Idées de soupers ${week.label} avec les rabais`,
  description: `5 soupers pour 4 à ${money(week.total)} au total, montés avec les rabais de Maxi, Super C et IGA, ${week.label}.`,
};

export default async function Week({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== week.slug) notFound();

  const jsonLd = meals.map((m) => ({
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: m.name,
    image: `${site.url}${m.photo}`,
    recipeYield: `${week.people} portions`,
    recipeIngredient: [...m.lines.map((l) => l.item), ...m.pantry],
    recipeInstructions: m.steps.map((s) => ({ "@type": "HowToStep", text: s })),
    estimatedCost: { "@type": "MonetaryAmount", currency: "CAD", value: m.price.toFixed(2) },
  }));

  return (
    <>
      <Header current="semaine" />
      <main id="contenu">
        <section className="wrap week-hero">
          <h1 className="h1 rise">Idées de soupers {week.label}</h1>
          <p className="lead rise-2">
            5 soupers pour {week.people} personnes, montés avec les rabais de la circulaire. Prix valides jusqu'au
            mercredi 23 décembre.
          </p>
          <div className="rise-3">
            <Price value={week.total} label={`au total, soit ${money(week.perPortion)} la portion`} />
          </div>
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
          {meals.map((m) => (
            <article key={m.id} id={m.id} className="recipe">
              <div className="recipe__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.photo} alt={m.alt} width={960} height={1200} loading="lazy" />
              </div>
              <div className="recipe__body">
                <p className="recipe__day">
                  {m.day} · {m.minutes}
                </p>
                <h2>{m.name}</h2>
                <Price value={m.price} label="pour 4" />
                <div>
                  <h3>En rabais cette semaine</h3>
                  <ul className="recipe__bill">
                    {m.lines.map((l) => (
                      <li key={l.item}>
                        <span>{l.item}</span>
                        {l.store ? <span className="tag">{l.store}</span> : <span />}
                        <span>{l.price ? money(l.price) : "déjà acheté"}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Dans le garde-manger</h3>
                  <p className="pantry">{m.pantry.join(" · ")}</p>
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
            <Grocery />
          </div>
        </section>

        <section className="section field-butter" aria-labelledby="go">
          <div className="wrap cta">
            <h2 id="go" className="h2">
              La semaine prochaine, ajustée à ton foyer.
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
