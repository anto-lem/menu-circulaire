import { neon } from "@neondatabase/serverless";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS = ["foyer", "soupers", "epicerie", "temps", "allergies"] as const;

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

  const url = process.env.DATABASE_URL;
  if (!url) {
    // Aucune base de données branchée : on ne perd rien en silence, on le signale dans les journaux Vercel.
    console.warn("[inscription] DATABASE_URL absent, inscription non enregistrée", { source: body.source });
    return Response.json({ ok: true, stocke: false });
  }

  const sql = neon(url);
  await sql`create table if not exists inscriptions (
    courriel text primary key,
    consentement boolean not null default false,
    consentement_le timestamptz,
    foyer text, soupers text, epicerie text, temps text, allergies text,
    source text,
    cree_le timestamptz not null default now(),
    maj_le timestamptz not null default now()
  )`;

  if (body.reponses) {
    const v = Object.fromEntries(FIELDS.map((f) => [f, clean(body[f])]));
    await sql`update inscriptions set foyer = ${v.foyer}, soupers = ${v.soupers}, epicerie = ${v.epicerie},
      temps = ${v.temps}, allergies = ${v.allergies}, maj_le = now() where courriel = ${courriel}`;
  } else {
    if (body.consentement !== true) return Response.json({ ok: false, erreur: "consentement" }, { status: 400 });
    await sql`insert into inscriptions (courriel, consentement, consentement_le, source)
      values (${courriel}, true, now(), ${clean(body.source, 40)})
      on conflict (courriel) do update set consentement = true, consentement_le = now(), maj_le = now()`;
  }
  return Response.json({ ok: true, stocke: true });
}
