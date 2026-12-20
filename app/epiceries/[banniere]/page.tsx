import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header, Price } from "@/components/Site";
import { EmailForm } from "@/components/Interactive";
import { CapsuleStackLazy as CapsuleStack } from "@/components/hx/Lazy";
import { money } from "@/lib/data";
import { filAriane, pageMeta } from "@/lib/seo";
import { banniereParSlug, bannieres, finValiditeFr, prixSouper, semaineCourante, soupersAvecBanniere, totalBanniere, totauxParBanniere } from "@/lib/semaines";

export function generateStaticParams() {
  return bannieres.map((b) => ({ banniere: b.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ banniere: string }> }): Promise<Metadata> {
  const { banniere } = await params;
  const b = banniereParSlug(banniere);
  if (!b) return {};
  const semaine = semaineCourante();
  return pageMeta({
    title: `Soupers avec les rabais de ${b.nom} cette semaine`,
    description: `Les rabais de ${b.nom} utilisés dans nos soupers ${semaine.label}, les recettes qui en profitent et le coût de ton épicerie.`,
    path: `/epiceries/${b.slug}`,
  });
}

export default async function Epicerie({ params }: { params: Promise<{ banniere: string }> }) {
  const { banniere } = await params;
  const b = banniereParSlug(banniere);
  if (!b) notFound();

  const semaine = semaineCourante();
  const soupers = soupersAvecBanniere(semaine, b.nom);
  const total = totalBanniere(semaine, b.nom);
  const lignes = soupers.flatMap((s) => s.lines.map((l) => ({ ...l, day: s.meal.day })));

  const vedette = soupers[0]?.meal;
  // La photo du souper en vedette est déjà en tête de page : la reprendre dans
  // l'empilement la faisait paraître trois fois sur /epiceries/maxi.
  const capsules = soupers.filter(({ meal }) => meal.id !== vedette?.id).slice(0, 4);
  const jsonLd = filAriane([{ name: `Rabais de ${b.nom}`, path: `/epiceries/${b.slug}` }]);
  const utilisees = totauxParBanniere(semaine).map((x) => x.nom);
  const autres = bannieres.filter((x) => x.nom !== b.nom);

  return (
    <>
      <Header />
      <main id="contenu">
        <section className="hero hero--store">
          <div className="wrap hero__grid">
            <div className="hero__text">
              <h1 className="h1">Soupers avec les rabais de {b.nom}</h1>
              <p className="lead">
                {lignes.length > 0
                  ? `Cette semaine, ${semaine.label} : ce que nos soupers achètent chez ${b.nom}. Prix de la circulaire, valides jusqu'au ${finValiditeFr(semaine)}. Lis toujours l'étiquette de chaque produit.`
                  : `Cette semaine, ${semaine.label}, nos soupers n'utilisent aucun rabais de ${b.nom}.`}
              </p>
              {total > 0 ? <Price value={total} label={`à acheter chez ${b.nom} cette semaine`} /> : null}
            </div>
            {vedette ? (
              <div className="hero__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vedette.photo}
                  srcSet={`${vedette.photo.replace(".jpg", "-480.webp")} 480w, ${vedette.photo.replace(".jpg", "-960.webp")} 960w`}
                  sizes="(max-width: 900px) 100vw, 45vw"
                  alt={vedette.alt}
                  width={960}
                  height={1200}
                  fetchPriority="high"
                />
                <div className="hero__note">
                  <p>
                    {vedette.day} : {vedette.short.toLowerCase()}
                    <small>Avec les rabais de {b.nom}</small>
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </section>


        {lignes.length > 0 ? (
          <>
            <section className="section field-white round-top" aria-labelledby="liste">
              <div className="wrap">
                <div className="section__head">
                  <h2 id="liste" className="h2">
                    Ta liste chez {b.nom}
                  </h2>
                  <p className="lead">Les articles en rabais que nos recettes utilisent, et le soir où ils servent.</p>
                </div>
                <ul className="gr__list">
                  {lignes.map((l) => (
                    <li key={l.item}>
                      <span className="gr__item">{l.item}</span>
                      <span className="tag">{l.day}</span>
                      <span className="gr__price">{money(l.price)}</span>
                    </li>
                  ))}
                </ul>
                <p className="gr__total">
                  Total chez {b.nom} : <strong>{money(total)}</strong>
                </p>
                <p className="note">
                  Les prix viennent de la circulaire de la semaine, avant taxes. Ils varient selon la succursale et la
                  région : le prix en magasin a le dernier mot.
                </p>
              </div>
            </section>
            {capsules.length > 1 ? (
              <section className="capsule" aria-labelledby="soupers-banniere">
                <div className="wrap section__head capsule__head">
                  <h2 id="soupers-banniere" className="h2">
                    La semaine chez {b.nom}, en images
                  </h2>
                </div>
                <div className="hx-slot" style={{ minHeight: `calc(${capsules.length} * 156.25svh)` }}>
                  <CapsuleStack
                    cards={capsules.map(({ meal, lines }) => ({
                      src: meal.photo,
                      alt: meal.alt,
                      title: `${meal.day} : ${meal.short.toLowerCase()}`,
                      text: `${lines.map((l) => l.item.split(",")[0]).join(" · ")}, en rabais chez ${b.nom}.`,
                    }))}
                    label={`Les soupers qui profitent des rabais de ${b.nom}`}
                  />
                </div>
              </section>
            ) : null}

            <section className="section" aria-labelledby="soupers">
              <div className="wrap">
                <div className="section__head">
                  <h2 id="soupers" className="h2">
                    Les soupers qui en profitent
                  </h2>
                </div>
                <ul className="dishes">
                  {soupers.map(({ meal, lines }) => (
                    <li key={meal.id} className="dishes__item">
                      <div className="dishes__img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={meal.photo} alt={meal.alt} width={960} height={1200} loading="lazy" />
                      </div>
                      <div className="dishes__body">
                        <p className="recipe__day">
                          {meal.day} · {meal.minutes}
                        </p>
                        <h3>{meal.name}</h3>
                        <Price value={prixSouper(meal)} label={`pour ${semaine.people}`} />
                        <p className="dishes__lines">
                          Chez {b.nom} : {lines.map((l) => l.item).join(" · ")}
                        </p>
                        <Link href={`/semaine/${semaine.slug}#${meal.id}`} className="link">
                          Voir la recette
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </>
        ) : (
          <section className="section field-white round-top" aria-labelledby="soupers">
            <div className="wrap">
              <div className="section__head">
                <h2 id="soupers" className="h2">
                  Rien de {b.nom} dans le plan de cette semaine
                </h2>
                <p className="lead">
                  Les soupers {semaine.label} sont montés avec les rabais d'autres bannières. {b.nom}, du groupe{" "}
                  {b.groupe}, revient dès que sa circulaire offre de vrais rabais. Voici quand même ce qu'on mange
                  cette semaine.
                </p>
              </div>
              <ul className="dishes">
                {semaine.meals.map((meal) => (
                  <li key={meal.id} className="dishes__item">
                    <div className="dishes__img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={meal.photo} alt={meal.alt} width={960} height={1200} loading="lazy" />
                    </div>
                    <div className="dishes__body">
                      <p className="recipe__day">
                        {meal.day} · {meal.minutes}
                      </p>
                      <h3>{meal.name}</h3>
                      <Price value={prixSouper(meal)} label={`pour ${semaine.people}`} />
                      <Link href={`/semaine/${semaine.slug}#${meal.id}`} className="link">
                        Voir la recette
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section" aria-labelledby="autres" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 id="autres" className="h2" style={{ fontSize: "1.7rem" }}>
              Les rabais des autres épiceries
            </h2>
            <div className="storelinks">
              {autres.map((x) => (
                <Link key={x.slug} href={`/epiceries/${x.slug}`} className="chip">
                  {x.nom}
                  {utilisees.includes(x.nom) ? " · au menu" : ""}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section field-butter" aria-labelledby="go">
          <div className="wrap cta">
            <h2 id="go" className="h2">
              Ton menu, monté sur ton épicerie.
            </h2>
            <EmailForm source={`epicerie-${b.slug}`} />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
