"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EmailForm, lireCourriel, oublierCourriel } from "@/components/Interactive";
import { semaineCourante } from "@/lib/semaines";

const questions = [
  { k: "foyer", q: "Vous êtes combien à table?", o: ["1", "2", "3 ou 4", "5 et plus"] },
  { k: "soupers", q: "Combien de soupers par semaine?", o: ["3", "5", "7"] },
  { k: "epicerie", q: "Ton épicerie?", o: ["Maxi", "Super C", "IGA", "Metro", "Provigo", "Peu importe"] },
  { k: "temps", q: "Le soir, tu as combien de temps?", o: ["20 min", "30 min", "45 min"] },
] as const;

type Key = (typeof questions)[number]["k"];

export function Signup() {
  // Le courriel vient de sessionStorage, jamais de l'URL. Il n'existe pas au
  // rendu serveur, d'où l'attente avant de choisir quoi afficher.
  const [courriel, setCourriel] = useState<string | null>(null);
  const [pret, setPret] = useState(false);
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Partial<Record<Key, string>>>({});
  const [allergies, setAllergies] = useState("");
  const [okAllergies, setOkAllergies] = useState(false);
  const [sent, setSent] = useState(false);
  const [echec, setEchec] = useState(false);

  useEffect(() => {
    setCourriel(lireCourriel());
    setPret(true);
  }, []);

  if (!pret) return <div className="signup" aria-busy="true" />;

  if (!courriel) {
    return (
      <div className="signup">
        <h1 className="h1">Tes soupers, chaque jeudi matin</h1>
        <p className="lead rise-2">Gratuit pendant le lancement. Commence par ton courriel, on te pose ensuite 4 petites questions.</p>
        <div className="rise-3">
          <EmailForm source="inscription" />
        </div>
      </div>
    );
  }

  const done = step >= questions.length;
  const cur = questions[Math.min(step, questions.length - 1)];
  // Une allergie est un renseignement de santé : elle ne part qu'avec un
  // consentement distinct, exigé seulement si le champ est rempli.
  const allergiesRemplies = allergies.trim().length > 0;
  const bloque = allergiesRemplies && !okAllergies;

  async function finish() {
    if (bloque) return;
    setEchec(false);
    try {
      const r = await fetch("/api/inscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courriel,
          ...a,
          allergies: allergiesRemplies ? allergies : undefined,
          consentementAllergies: allergiesRemplies ? okAllergies : undefined,
          reponses: true,
        }),
      });
      if (!r.ok) throw new Error();
      // Même garde que le formulaire courriel : stocke: false veut dire rien d'enregistré.
      const data: { stocke?: boolean } = await r.json().catch(() => ({}));
      if (data.stocke !== true) throw new Error();
      oublierCourriel();
      setSent(true);
    } catch {
      setEchec(true);
    }
  }

  return (
    <div className="signup">
      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.max(0.04, Math.min(step, questions.length) / questions.length)})` }} />
      </div>
      <p role="status" style={{ fontWeight: 600 }}>
        C'est noté : {courriel}
      </p>
      {sent ? (
        <div style={{ display: "grid", gap: "1.25rem" }}>
          <h1 className="h1">C'est parti pour jeudi.</h1>
          <p className="lead">
            Ton premier plan arrive jeudi matin{a.soupers ? `, ${a.soupers} soupers` : ""}
            {a.foyer ? ` pour ${a.foyer}` : ""}
            {a.epicerie && a.epicerie !== "Peu importe" ? `, chez ${a.epicerie}` : ""}. En attendant, la semaine{" "}
            {semaineCourante().label} est déjà en ligne.
          </p>
          <p>
            <Link href={`/semaine/${semaineCourante().slug}`} className="btn">
              Voir les soupers de cette semaine
            </Link>
          </p>
        </div>
      ) : !done ? (
        <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
          <legend className="h2" style={{ padding: 0 }}>
            {cur.q}
          </legend>
          <div className="choices">
            {cur.o.map((label) => (
              <button
                key={label}
                type="button"
                className="chip"
                aria-pressed={a[cur.k] === label}
                onClick={() => {
                  setA({ ...a, [cur.k]: label });
                  setStep(step + 1);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "2rem", marginTop: "1.5rem" }}>
            {step > 0 ? (
              <button type="button" className="textbtn" onClick={() => setStep(step - 1)}>
                Retour
              </button>
            ) : null}
            <button type="button" className="textbtn" onClick={() => setStep(step + 1)}>
              Passer
            </button>
          </div>
        </fieldset>
      ) : (
        <div style={{ display: "grid", gap: "1rem", maxWidth: "36rem" }}>
          <h1 className="h2">Des allergies ou des aliments à éviter?</h1>
          <label htmlFor="allergies" style={{ fontWeight: 600 }}>
            Allergies (facultatif)
          </label>
          <input
            id="allergies"
            className="input"
            type="text"
            value={allergies}
            onChange={(e) => setAllergies(e.target.value)}
            placeholder="Ex. arachides, poisson"
            aria-describedby="allergies-aide"
          />
          <p id="allergies-aide" className="note">
            Une allergie est un renseignement de santé. Si tu l’indiques, on l’utilise seulement pour adapter ton plan,
            et tu peux la retirer en tout temps. Lis toujours les étiquettes.
          </p>
          {allergiesRemplies ? (
            <label className="ef__consent">
              <input type="checkbox" checked={okAllergies} onChange={(e) => setOkAllergies(e.target.checked)} />
              <span>J’accepte que mes allergies servent à adapter mon plan.</span>
            </label>
          ) : null}
          <button type="button" className="btn" onClick={finish} disabled={bloque} style={{ justifySelf: "start" }}>
            Terminer
          </button>
          <p className="ef__msg" role="status" aria-live="polite">
            {bloque
              ? "Coche la case pour que tes allergies servent à adapter ton plan, ou vide le champ."
              : echec
                ? "On n'a pas pu enregistrer tes réponses. Réessaie dans un moment."
                : ""}
          </p>
          <button type="button" className="textbtn" onClick={() => setStep(step - 1)} style={{ justifySelf: "start" }}>
            Retour
          </button>
        </div>
      )}
    </div>
  );
}
