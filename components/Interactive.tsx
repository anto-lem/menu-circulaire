"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { money } from "@/lib/data";
import {
  coutParPortion,
  lignesAchetees,
  prixSouper,
  totalSemaine,
  totauxParBanniere,
  type Banniere,
  type Semaine,
} from "@/lib/semaines";
import { Allergenes, Price } from "./Site";

/** Le courriel voyage entre l'inscription et le questionnaire sans passer par
 *  l'URL. sessionStorage meurt avec l'onglet, et on le vide à la fin du
 *  parcours. Les accès sont protégés : en navigation privée ils peuvent lever. */
const CLE_COURRIEL = "mc:courriel";

export function garderCourriel(v: string) {
  try {
    sessionStorage.setItem(CLE_COURRIEL, v);
  } catch {}
}

export function lireCourriel(): string | null {
  try {
    return sessionStorage.getItem(CLE_COURRIEL);
  } catch {
    return null;
  }
}

export function oublierCourriel() {
  try {
    sessionStorage.removeItem(CLE_COURRIEL);
  } catch {}
}

export function EmailForm({ source, dark = false }: { source: string; dark?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ok) {
      setState("error");
      setMsg("Coche la case pour accepter de recevoir nos courriels.");
      return;
    }
    setState("busy");
    try {
      const r = await fetch("/api/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courriel: email, consentement: true, source }),
      });
      if (!r.ok) throw new Error();
      // L'API répond 200 avec stocke: false quand aucune base n'est branchée.
      // Sans ce test, on remercierait l'abonné pour un courriel parti nulle part.
      const data: { stocke?: boolean } = await r.json().catch(() => ({}));
      if (data.stocke !== true) throw new Error();
      // Jamais dans l'URL : elle finirait dans l'historique, les journaux du
      // serveur et l'en-tête Referer. sessionStorage est vidé à la fin du parcours.
      garderCourriel(email);
      router.push("/inscription");
    } catch {
      setState("error");
      setMsg("On n'a pas pu enregistrer ton courriel. Réessaie dans un moment.");
    }
  }

  return (
    <form className={`ef${dark ? " ef--dark" : ""}`} onSubmit={submit} noValidate={false}>
      <label htmlFor={`${id}-e`} className="ef__label">
        Ton courriel
      </label>
      <div className="ef__row">
        <input
          id={`${id}-e`}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="toi@exemple.ca"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn" type="submit" disabled={state === "busy"}>
          {state === "busy" ? "Un instant…" : "Recevoir mes menus"}
        </button>
      </div>
      <label className="ef__consent">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>
          J’accepte de recevoir le plan de soupers du jeudi et les messages liés au service. Je peux me désabonner en
          tout temps.{" "}
          <Link href="/confidentialite" className="link-inline">
            Politique de confidentialité
          </Link>
        </span>
      </label>
      <p className="ef__msg" role="status" aria-live="polite">
        {state === "error" ? msg : ""}
      </p>
    </form>
  );
}

export function Tonight({ semaine }: { semaine: Semaine }) {
  const meals = semaine.meals;
  // « Ce soir » s'ouvre sur le souper du jour quand il y en a un, sinon sur le
  // premier. Calculé après le montage : le serveur et le client n'ont pas
  // forcément le même jour, et un rendu divergent casse l'hydratation.
  const [i, setI] = useState(0);
  useEffect(() => {
    const jours = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
    const aujourdhui = jours[new Date().getDay()];
    const n = meals.findIndex((m) => m.day === aujourdhui);
    if (n >= 0) setI(n);
  }, [meals]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const m = meals[i];

  function onKey(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let n = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (idx + 1) % meals.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (idx - 1 + meals.length) % meals.length;
    else return;
    e.preventDefault();
    setI(n);
    refs.current[n]?.focus();
  }

  return (
    <div className="tn">
      <div className="tn__pick" role="group" aria-label="Choisis un soir">
        {meals.map((x, idx) => (
          <button
            key={x.id}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            className="tnp"
            aria-pressed={idx === i}
            onClick={() => setI(idx)}
            onKeyDown={(e) => onKey(e, idx)}
          >
            <span className="tnp__shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.photo} alt="" width={960} height={1200} loading="lazy" />
            </span>
            <span className="tnp__day">{x.day}</span>
            <span className="tnp__name">{x.short}</span>
          </button>
        ))}
      </div>
      <div className="tn__card" aria-live="polite">
        <div className="tn__img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={m.id} src={m.photo} alt={m.alt} width={960} height={1200} className="fade" />
        </div>
        <div className="tn__body">
          <p className="tn__meta">
            {m.day} · {m.minutes}
          </p>
          <h3 className="tn__name">{m.name}</h3>
          <Price value={prixSouper(m)} label={`pour ${semaine.people}`} />
          <ul className="tn__lines">
            {m.lines
              .filter((l) => l.banniere)
              .map((l) => (
                <li key={l.item}>
                  <span>{l.item}</span>
                  <span className="tag">{l.banniere}</span>
                </li>
              ))}
          </ul>
          <Allergenes liste={m.allergenes} />
          <Link href={`/semaine/${semaine.slug}#${m.id}`} className="link">
            Voir la recette
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Grocery({ semaine }: { semaine: Semaine }) {
  const [sel, setSel] = useState<Banniere | null>(null);
  const lines = lignesAchetees(semaine);
  const totaux = totauxParBanniere(semaine);
  const total = sel ? totaux.find((s) => s.nom === sel)?.total ?? 0 : totalSemaine(semaine);
  return (
    <div className="gr">
      <div className="gr__stores" role="group" aria-label="Filtrer par épicerie">
        <button type="button" className="chip" aria-pressed={sel === null} onClick={() => setSel(null)}>
          Tout
        </button>
        {totaux.map((s) => (
          <button
            key={s.nom}
            type="button"
            className="chip"
            aria-pressed={sel === s.nom}
            onClick={() => setSel(sel === s.nom ? null : s.nom)}
          >
            {s.nom} · {money(s.total)}
          </button>
        ))}
      </div>
      <ul className="gr__list">
        {lines.map((l) => (
          <li key={l.item} className={sel && sel !== l.banniere ? "is-dim" : undefined}>
            <span className="gr__item">{l.item}</span>
            <span className="tag">{l.banniere}</span>
            <span className="gr__price">{money(l.price)}</span>
          </li>
        ))}
      </ul>
      <p className="gr__total" aria-live="polite">
        {sel ? `Chez ${sel}` : "Total de la semaine"}, articles en rabais seulement :{" "}
        <strong>{money(total)}</strong>
      </p>
      <p className="note">
        Soit {money(coutParPortion(semaine))} la portion pour {semaine.people} personnes. Garde-manger à compléter :
        les articles que tu as déjà ne sont pas comptés. Prix de la circulaire, taxes en sus : le prix en magasin a le
        dernier mot.
      </p>
    </div>
  );
}
