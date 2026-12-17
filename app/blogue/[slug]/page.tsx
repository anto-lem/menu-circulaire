import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Site";
import { EmailForm } from "@/components/Interactive";
import { ArticleCard, Blocs } from "@/components/Blogue";
import { site } from "@/lib/data";
import { filAriane, pageMeta } from "@/lib/seo";
import { articleParSlug, dateFr, texteBrut, tousLesArticles } from "@/lib/blogue";

export function generateStaticParams() {
  return tousLesArticles().map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articleParSlug(slug);
  if (!a) return {};
  const base = pageMeta({ title: a.title, description: a.description, path: `/blogue/${a.slug}`, image: a.image });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: a.date,
      modifiedTime: a.maj ?? a.date,
      section: a.categorie,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articleParSlug(slug);
  if (!a) notFound();

  const titres = a.blocs.filter((b): b is { t: "h2"; x: string; id: string } => b.t === "h2" && Boolean(b.id));
  const lies = (a.lies ?? [])
    .map((s) => articleParSlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd: object[] = [
    filAriane([
      { name: "Blogue", path: "/blogue" },
      { name: a.title, path: `/blogue/${a.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: a.title,
      description: a.description,
      image: `${site.url}${a.image}`,
      datePublished: a.date,
      dateModified: a.maj ?? a.date,
      inLanguage: "fr-CA",
      mainEntityOfPage: `${site.url}/blogue/${a.slug}`,
      articleSection: a.categorie,
      keywords: a.motCle,
      author: { "@type": "Organization", name: site.name, url: site.url },
      publisher: { "@type": "Organization", name: site.name, url: site.url, logo: { "@type": "ImageObject", url: `${site.url}/assets/favicon.svg` } },
    },
  ];
  if (a.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: texteBrut(f.a) } })),
    });
  }

  return (
    <>
      <Header current="blogue" />
      <main id="contenu">
        <article className="barticle">
          <header className="wrap barticle__head">
            <nav aria-label="Fil d'Ariane" className="crumbs">
              <Link href="/">Accueil</Link> <span aria-hidden="true">›</span> <Link href="/blogue">Blogue</Link>
            </nav>
            <p className="bcard__meta">
              {a.categorie} · {a.minutes} min de lecture · <time dateTime={a.maj ?? a.date}>{dateFr(a.maj ?? a.date)}</time>
            </p>
            <h1 className="h1 barticle__h1">{a.h1}</h1>
            <p className="lead">{a.chapeau}</p>
          </header>
          <div className="wrap">
            <div className="barticle__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a.image}
                srcSet={`${a.image.replace(".jpg", "-480.webp")} 480w, ${a.image.replace(".jpg", "-960.webp")} 960w`}
                sizes="(max-width: 900px) 100vw, 900px"
                alt={a.imageAlt}
                width={960}
                height={1200}
                fetchPriority="high"
              />
            </div>
          </div>
          <div className="wrap barticle__layout">
            {titres.length > 2 ? (
              <nav className="toc" aria-label="Dans cet article">
                <p className="toc__title">Dans cet article</p>
                <ol>
                  {titres.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.x}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <div className="prose barticle__body">
              <Blocs blocs={a.blocs} />
              {a.faq?.length ? (
                <section aria-labelledby="faq-article" className="barticle__faq">
                  <h2 id="faq-article">Questions fréquentes</h2>
                  <div className="faq">
                    {a.faq.map((f) => (
                      <details key={f.q}>
                        <summary>{f.q}</summary>
                        <p>{f.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </article>

        {lies.length ? (
          <section className="section field-white round-top" aria-labelledby="a-lire">
            <div className="wrap">
              <div className="section__head">
                <h2 id="a-lire" className="h2">
                  À lire ensuite
                </h2>
              </div>
              <div className="bgrid">
                {lies.map((l) => (
                  <ArticleCard key={l.slug} a={l} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section field-butter" aria-labelledby="go">
          <div className="wrap cta">
            <h2 id="go" className="h2">
              Tes soupers, chaque jeudi.
            </h2>
            <EmailForm source={`blogue-${a.slug}`} />
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
