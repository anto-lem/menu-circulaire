const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Les cinq réponses du questionnaire, et le nom de l'attribut Brevo qui les reçoit. */
const CHAMPS = {
  foyer: "FOYER",
  soupers: "SOUPERS",
  epicerie: "EPICERIE",
  temps: "TEMPS",
  allergies: "ALLERGIES",
} as const;

/** La date du jour côté serveur, en AAAA-MM-JJ. */
function aujourdhui(): string {
  return new Date().toISOString().slice(0, 10);
}

function clean(v: unknown, max = 200): string | null {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const courriel = clean(body.courriel, 254)?.toLowerCase();
  if (!courriel || !EMAIL.test(courriel)) return Response.json({ ok: false, erreur: "courriel" }, { status: 400 });

  // Première étape : on exige le consentement. Deuxième étape (reponses) : le
  // contact existe déjà, on ne fait que compléter ses attributs.
  const reponses = body.reponses === true;
  if (!reponses && body.consentement !== true) {
    return Response.json({ ok: false, erreur: "consentement" }, { status: 400 });
  }

  // Une allergie est un renseignement de santé : pas de drapeau de consentement,
  // pas d'allergie. Le refus est ici et pas seulement dans l'interface, pour
  // qu'un appel direct à l'API ne puisse pas contourner la case.
  const allergies = clean(body.allergies);
  if (allergies && body.consentementAllergies !== true) {
    return Response.json({ ok: false, erreur: "consentement-allergies" }, { status: 400 });
  }

  const cle = process.env.BREVO_API_KEY;
  const liste = Number(process.env.BREVO_LIST_ID);
  if (!cle) {
    // Aucune infolettre branchée : on ne perd rien en silence, le client voit
    // stocke: false et affiche une erreur au lieu d'un faux merci.
    console.warn("[inscription] BREVO_API_KEY absent, inscription non enregistrée", { source: body.source });
    return Response.json({ ok: true, stocke: false });
  }

  const attributes: Record<string, string> = {};
  if (reponses) {
    for (const [champ, attribut] of Object.entries(CHAMPS)) {
      const v = champ === "allergies" ? allergies : clean(body[champ]);
      if (v) attributes[attribut] = v;
    }
    // Preuve du consentement au renseignement de santé. La date vient du
    // serveur, jamais d'une valeur fournie par le client.
    if (allergies && body.consentementAllergies === true) {
      attributes.ALLERGIES_CONSENTEMENT_LE = aujourdhui();
    }
  } else {
    const source = clean(body.source, 40);
    if (source) attributes.SOURCE = source;
    attributes.CONSENTEMENT_LE = aujourdhui();
  }

  try {
    const r = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: { "api-key": cle, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        email: courriel,
        attributes,
        ...(Number.isInteger(liste) && liste > 0 ? { listIds: [liste] } : {}),
        updateEnabled: true,
      }),
    });
    // 201 à la création, 204 à la mise à jour d'un contact déjà connu.
    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      console.error("[inscription] Brevo a refusé l'inscription", { statut: r.status, detail: detail.slice(0, 300) });
      return Response.json({ ok: false, stocke: false }, { status: 502 });
    }
  } catch (e) {
    console.error("[inscription] Brevo injoignable", e);
    return Response.json({ ok: false, stocke: false }, { status: 502 });
  }

  return Response.json({ ok: true, stocke: true });
}
