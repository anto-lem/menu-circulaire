import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header, Price, Steps } from "@/components/Site";
import { EmailForm, Tonight } from "@/components/Interactive";
import ScrollExpand from "@/components/hx/ScrollExpand";
import { CapsuleStackLazy as CapsuleStack } from "@/components/hx/Lazy";
import LightRays from "@/components/hx/LightRaysLazy";
import { faq, money, palette, plans } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { coutParPortion, finValiditeFr, prixSouper, semaineCourante, totalSemaine, totauxParBanniere } from "@/lib/semaines";

export const metadata: Metadata = pageMeta({
  title: "Menus Circulaire · Soupers de la semaine avec les rabais de la circulaire",
  description:
    "Chaque jeudi, 5 soupers pas chers montés avec les rabais de Maxi, Super C, IGA, Metro et Provigo. Recettes simples, liste d'épicerie par magasin et coût total.",
  path: "/",
  absolu: true,
});

export default function Home() {
  const semaine = semaineCourante();
  const total = totalSemaine(semaine);
  const stores = totauxParBanniere(semaine);
  const apercu = semaine.meals.slice(0, 4).map((m) => ({
    src: m.photo,
    alt: m.alt,
    title: `${m.day} : ${m.short.toLowerCase()}`,
    text: `${m.name}. ${money(prixSouper(m))} pour ${semaine.people}.`,
  }));
  // Choix éditorial : le quatrième souper, le plus photogénique de la semaine.
  const vedette = semaine.meals[3] ?? semaine.meals[0];

  return (
    <>
      <Header />
      <main id="contenu">
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__text">
              <h1 className="h1">Tes soupers de la semaine, en rabais.</h1>
              <p className="lead rise-2">
                Chaque jeudi, on lit les circulaires de Maxi, Super C, IGA, Metro et Provigo et on t'envoie 5 soupers
                simples, la liste d'épicerie et le coût total.
              </p>
              <div className="rise-3">
                <EmailForm source="accueil" />
              </div>
            </div>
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
                  {semaine.meals.length} soupers pour {semaine.people}
                  <small>
                    Semaine {semaine.label} · {money(coutParPortion(semaine))} la portion
                  </small>
                </p>
                <Price value={total} />
              </div>
            </div>
          </div>
        </section>

        <section className="expand" aria-label="Le comptoir de la semaine">
          <ScrollExpand body={`${semaine.meals.length} soupers pour ${semaine.people}, ${money(total)} avec les rabais de la semaine.`} />
        </section>

        <section className="section field-white round-top" aria-labelledby="cinq-soupers">
          <div className="wrap">
            <div className="section__head">
              <h2 id="cinq-soupers" className="h2">
                Qu'est-ce qu'on mange cette semaine?
              </h2>
              <p className="lead">
                Choisis un souper pour voir ce qu'il coûte et où l'acheter. À acheter d'ici le{" "}
                {finValiditeFr(semaine)}.
              </p>
            </div>
            <Tonight semaine={semaine} />
          </div>
        </section>

        <section className="section field-sage" aria-labelledby="comment">
          <div className="wrap">
            <div className="section__head">
              <h2 id="comment" className="h2">
                La circulaire sort mardi. Ton plan arrive jeudi.
              </h2>
            </div>
            <Steps />
            <p style={{ marginTop: "3rem" }}>
              <Link href="/comment-ca-marche" className="link" style={{ color: "var(--butter)" }}>
                Comment ça marche
              </Link>
            </p>
          </div>
        </section>

        <section className="capsule" aria-labelledby="apercu">
          <div className="wrap section__head capsule__head">
            <h2 id="apercu" className="h2">
              Un aperçu de la semaine
            </h2>
            <p className="lead">Quatre des cinq soupers, avec ce qu'ils coûtent pour {semaine.people}.</p>
          </div>
          <div className="hx-slot" style={{ minHeight: `calc(${apercu.length} * 156.25svh)` }}>
            <CapsuleStack cards={apercu} label="Aperçu de la semaine : quatre soupers qui s'empilent pendant le défilement" />
          </div>
        </section>

        <section className="section field-blush" aria-labelledby="facture">
          <div className="wrap bill">
            <div style={{ display: "grid", gap: "1.25rem" }}>
              <h2 id="facture" className="h2">
                La facture de la semaine
              </h2>
              <div className="bill__big">
                <Price value={total} label={`pour ${semaine.meals.length * semaine.people} portions`} />
              </div>
              <p>
                <Link href={`/semaine/${semaine.slug}`} className="link">
                  Voir les 5 recettes et la liste
                </Link>
              </p>
            </div>
            <div className="bill__stores">
              {stores.map((s) => (
                <p key={s.nom} className="bill__store">
                  <span>{s.nom}</span>
                  <span>{money(s.total)}</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="prix">
          <div className="wrap">
            <div className="section__head">
              <h2 id="prix" className="h2">
                Gratuit, puis moins qu'un café par mois.
              </h2>
              <p className="lead">Pendant le lancement, le plan personnalisé est offert. Taxes en sus après.</p>
            </div>
            <div className="plans">
              {plans.map((p) => (
                <article key={p.id} className={`plan${p.featured ? " plan--featured" : ""}`}>
                  {p.featured ? <span className="plan__badge">Recommandé</span> : null}
                  <h3 className="plan__name">{p.name}</h3>
                  <div>
                    <p className="plan__price">{p.price}</p>
                    <p className="plan__sub">{p.sub}</p>
                  </div>
                  <p>{p.pitch}</p>
                </article>
              ))}
            </div>
            <p style={{ marginTop: "2rem" }}>
              <Link href="/prix" className="link">
                Comparer les forfaits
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
                Les prix viennent des circulaires de la semaine, avant taxes. Ils changent selon la succursale et la
                région : le prix affiché en magasin a toujours le dernier mot.
              </p>
              <p>
                <Link href="/sources-et-avertissement" className="link">
                  D'où viennent les prix
                </Link>
              </p>
              <p>
                <Link href="/blogue" className="link">
                  Nos guides pour économiser sur l'épicerie
                </Link>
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

        <section className="section field-butter cta-light" aria-labelledby="go">
          <div className="cta-light__bg" aria-hidden="true">
            <LightRays background={palette.butter} />
          </div>
          <div className="wrap cta">
            <h2 id="go" className="h2">
              Ton premier plan arrive jeudi.
            </h2>
            <EmailForm source="accueil-bas" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
