import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Politique de confidentialité",
  description:
    "Ce que Menus Circulaire recueille, pourquoi, où c'est conservé et comment faire supprimer tes renseignements.",
  path: "/confidentialite",
});

export default function Page() {
  return (
    <Legal title="Politique de confidentialité">
      <h2>Ce qu'on recueille</h2>
      <ul>
        <li>Ton courriel et ton consentement à recevoir nos menus, avec la date.</li>
        <li>Tes réponses au questionnaire : taille du foyer, nombre de soupers, épicerie, temps et allergies.</li>
      </ul>
      <h2>Pourquoi</h2>
      <p>Seulement pour bâtir et t'envoyer ton plan de soupers. On ne vend ni ne loue tes renseignements.</p>
      <h2>Où c'est conservé</h2>
      <p>
        Chez nos fournisseurs d'hébergement et de base de données, qui peuvent être situés hors du Québec. Tes
        renseignements sont supprimés quand tu te désabonnes et le demandes.
      </p>
      <h2>Tes droits</h2>
      <p>
        Tu peux consulter, corriger ou faire supprimer tes renseignements, et retirer ton consentement en tout temps.
        Écris à <a href={`mailto:${site.email}`}>{site.email}</a>. La personne responsable de la protection des
        renseignements personnels répond à cette adresse.
      </p>
      <h2>Témoins (cookies)</h2>
      <p>Le site n'utilise pas de témoins publicitaires.</p>
    </Legal>
  );
}
