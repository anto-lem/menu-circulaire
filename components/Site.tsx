import Link from "next/link";
import { splitMoney } from "@/lib/data";
import { semainesVoisines } from "@/lib/semaines";

const nav = [
  { href: "/semaine", label: "Cette semaine", key: "semaine" },
  { href: "/comment-ca-marche", label: "Comment ça marche", key: "comment" },
  { href: "/prix", label: "Prix", key: "prix" },
  { href: "/blogue", label: "Blogue", key: "blogue" },
];

export function Header({ current }: { current?: string }) {
  return (
    <header className="hd">
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <div className="wrap hd__in">
        <Link href="/" className="logo" aria-label="Menus Circulaire, accueil">
          <span className="logo__dot" aria-hidden="true" />
          Menus Circulaire
        </Link>
        <nav aria-label="Navigation principale" className="hd__nav">
          {nav.map((n) => (
            <Link key={n.key} href={n.href} aria-current={current === n.key ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/inscription" className="btn btn--small">
          <span className="only-wide">Recevoir mes menus</span>
          <span className="only-narrow">S'inscrire</span>
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__cols">
          <div>
            <p className="ft__lead">Des soupers pas chers, décidés pour toi, chaque jeudi.</p>
            <Link href="/inscription" className="btn btn--light">
              Recevoir mes menus
            </Link>
          </div>
          <nav aria-label="Pages du site" className="ft__links">
            <Link href="/semaine">Cette semaine</Link>
            <Link href="/semaines">Toutes les semaines</Link>
            <Link href="/comment-ca-marche">Comment ça marche</Link>
            <Link href="/prix">Prix</Link>
            <Link href="/blogue">Blogue</Link>
            <Link href="/inscription">Inscription</Link>
          </nav>
          <nav aria-label="Informations" className="ft__links">
            <Link href="/qui-sommes-nous">Qui sommes-nous</Link>
            <Link href="/sources-et-avertissement">Sources et avertissement</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <Link href="/conditions">Conditions d'utilisation</Link>
          </nav>
        </div>
        <p className="ft__word" aria-hidden="true">
          Menus Circulaire
        </p>
        <p className="ft__small">
          Conçu à Québec. Les marques d'épiceries appartiennent à leurs propriétaires et ne nous commanditent pas.
        </p>
      </div>
    </footer>
  );
}

export function WeekNav({ slug }: { slug: string }) {
  const { precedente, suivante } = semainesVoisines(slug);
  if (!precedente && !suivante) {
    return (
      <nav className="wrap weeknav weeknav--seul" aria-label="Autres semaines">
        <Link href="/semaines" className="weeknav__item">
          <span className="weeknav__dir">Archives</span>
          <span className="weeknav__name">Toutes les semaines</span>
        </Link>
      </nav>
    );
  }
  return (
    <nav className="wrap weeknav" aria-label="Autres semaines">
      {precedente ? (
        <Link href={`/semaine/${precedente.slug}`} className="weeknav__item" rel="prev">
          <span className="weeknav__dir">Semaine précédente</span>
          <span className="weeknav__name">{precedente.label}</span>
        </Link>
      ) : (
        <Link href="/semaines" className="weeknav__item">
          <span className="weeknav__dir">Archives</span>
          <span className="weeknav__name">Toutes les semaines</span>
        </Link>
      )}
      {suivante ? (
        <Link href={`/semaine/${suivante.slug}`} className="weeknav__item weeknav__item--next" rel="next">
          <span className="weeknav__dir">Semaine suivante</span>
          <span className="weeknav__name">{suivante.label}</span>
        </Link>
      ) : (
        <Link href="/semaines" className="weeknav__item weeknav__item--next">
          <span className="weeknav__dir">Archives</span>
          <span className="weeknav__name">Toutes les semaines</span>
        </Link>
      )}
    </nav>
  );
}

export function Price({ value, label }: { value: number; label?: string }) {
  const { dollars, cents } = splitMoney(value);
  return (
    <span className="price">
      <span className="sr-only">{`${dollars},${cents} $${label ? " " + label : ""}`}</span>
      <span aria-hidden="true">
        {dollars}
        <sup>,{cents}</sup>
        <span className="price__cur">$</span>
      </span>
      {label ? (
        <span className="price__label" aria-hidden="true">
          {label}
        </span>
      ) : null}
    </span>
  );
}

/** Allergènes d'un souper. Une liste vide ne promet rien : elle dit seulement
 *  qu'aucun allergène prioritaire ne figure parmi les ingrédients nommés. Le
 *  rappel de lire les étiquettes accompagne toujours la mention. */
export function Allergenes({ liste }: { liste: string[] }) {
  return (
    <p className="allerg">
      <strong>Allergènes :</strong>{" "}
      {liste.length > 0 ? liste.join(", ") : "aucun parmi les ingrédients listés"}. Lis toujours les étiquettes.
    </p>
  );
}

export function Steps() {
  const s = [
    { d: "Mardi", t: "Mardi, on lit la circulaire", p: "Maxi, Super C, IGA, Metro et Provigo publient leurs rabais. On garde les vrais." },
    { d: "Mercredi", t: "Mercredi, on monte tes soupers", p: "Selon ton foyer, ton épicerie, tes allergies et ton temps le soir." },
    { d: "Jeudi", t: "Jeudi, tu reçois ton plan", p: "Recettes simples, liste par magasin, coût total. Les rabais tiennent jusqu'au mercredi suivant." },
  ];
  return (
    <ol className="steps">
      {s.map((x) => (
        <li key={x.d} className="steps__item">
          <h3>{x.t}</h3>
          <p>{x.p}</p>
        </li>
      ))}
    </ol>
  );
}
