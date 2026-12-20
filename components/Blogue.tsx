import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { Article, Bloc } from "@/lib/blogue";
import { chiffres } from "@/lib/blogue";
import { money } from "@/lib/data";
import { finValiditeFr, prixSouper, semaineCourante } from "@/lib/semaines";

/** Rend **gras** et [lien](/chemin). Les liens internes passent par next/link. */
export function Inline({ x: brut }: { x: string }) {
  // Les valeurs calculées sont substituées avant l'analyse du gras et des liens.
  const x = chiffres(brut);
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(x))) {
    if (m.index > last) out.push(x.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++}>{m[1]}</strong>);
    else if (m[3].startsWith("/"))
      out.push(
        <Link key={k++} href={m[3]} className="link-inline">
          {m[2]}
        </Link>,
      );
    else
      out.push(
        <a key={k++} href={m[3]} className="link-inline" rel="noopener">
          {m[2]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < x.length) out.push(x.slice(last));
  return <>{out}</>;
}

function SemaineEnCours() {
  const s = semaineCourante();
  return (
    <div className="bsemaine">
      <ul className="bsemaine__list">
        {s.meals.map((m) => (
          <li key={m.id} className="bsemaine__item">
            <Link href={`/semaine/${s.slug}#${m.id}`} className="bsemaine__link">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.photo.replace(".jpg", "-480.webp")}
                alt={m.alt}
                width={480}
                height={600}
                loading="lazy"
              />
              <span className="bsemaine__day">{m.day}</span>
              <span className="bsemaine__name">{m.name}</span>
              <span className="bsemaine__price">
                {money(prixSouper(m))} pour {s.people}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="bsemaine__note">
        Semaine {s.label}. Prix de la circulaire, avant taxes, valides jusqu'au {finValiditeFr(s)}.
      </p>
    </div>
  );
}

export function Blocs({ blocs }: { blocs: Bloc[] }) {
  return (
    <>
      {blocs.map((b, i) => {
        switch (b.t) {
          case "p":
            return (
              <p key={i}>
                <Inline x={b.x} />
              </p>
            );
          case "h2":
            return (
              <h2 key={i} id={b.id}>
                {b.x}
              </h2>
            );
          case "h3":
            return <h3 key={i}>{b.x}</h3>;
          case "ul":
          case "ol": {
            const Tag = b.t;
            return (
              <Tag key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline x={it} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "note":
            return (
              <p key={i} className="note">
                <Inline x={b.x} />
              </p>
            );
          case "semaine":
            return <SemaineEnCours key={i} />;
          default:
            return <Fragment key={i} />;
        }
      })}
    </>
  );
}

export function ArticleCard({ a, eager = false, niveau = 3 }: { a: Article; eager?: boolean; niveau?: 2 | 3 }) {
  const Titre = niveau === 2 ? "h2" : "h3";
  return (
    <article className="bcard">
      <Link href={`/blogue/${a.slug}`} className="bcard__link">
        <div className="bcard__img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={a.image.replace(".jpg", "-480.webp")}
            alt=""
            width={480}
            height={600}
            loading={eager ? "eager" : "lazy"}
          />
        </div>
        <p className="bcard__meta">
          {a.categorie} · {a.minutes} min de lecture
        </p>
        <Titre className="bcard__title">{a.h1}</Titre>
        <p className="bcard__text">{a.chapeau}</p>
      </Link>
    </article>
  );
}
