import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Politique de confidentialité",
  description:
    "Ce que Menus Circulaire recueille, pourquoi, avec qui on le partage et comment tu gardes le contrôle de tes renseignements.",
  path: "/confidentialite",
});

export default function Page() {
  // Les phrases qui dépendent d'un champ vide ne s'affichent pas : aucun crochet
  // ne doit paraître au rendu.
  const courriel = site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : null;

  return (
    <Legal title="Politique de confidentialité" maj="20 décembre 2026">
      <p>
        Menus Circulaire respecte ta vie privée. Cette page explique ce qu'on garde sur toi, pourquoi, avec qui on le
        partage et comment tu gardes le contrôle.
      </p>

      <h2>Qui est responsable</h2>
      <p>
        Menus Circulaire est exploité par Antoine Lemieux{site.formeJuridique ? `, ${site.formeJuridique}` : ""}, à
        Québec. Antoine est aussi la personne responsable de la protection des renseignements personnels.
      </p>
      {courriel ? <p>Écris-lui à {courriel}.{site.adressePostale ? ` Adresse postale : ${site.adressePostale}.` : ""}</p> : null}

      <h2>Ce qu'on recueille</h2>
      <p>Quand tu t'inscris :</p>
      <ul>
        <li>ton adresse courriel;</li>
        <li>la date de ton consentement et la source de ton inscription.</li>
      </ul>
      <p>Quand tu réponds au questionnaire :</p>
      <ul>
        <li>la taille de ton foyer;</li>
        <li>le nombre de soupers que tu veux par semaine;</li>
        <li>ton épicerie habituelle;</li>
        <li>le temps que tu veux passer à cuisiner;</li>
        <li>tes allergies, seulement si tu choisis de les indiquer.</li>
      </ul>
      <p>
        Pour l'instant, le service est gratuit et on ne te demande aucun paiement. Quand une offre payante ouvrira,
        cette page sera mise à jour pour dire comment les paiements sont traités.
      </p>

      <h2>Pourquoi on les utilise</h2>
      <ul>
        <li>t'envoyer ton plan de soupers chaque jeudi;</li>
        <li>adapter ce plan à ton foyer, à ton épicerie et à tes allergies;</li>
        <li>répondre à tes messages;</li>
        <li>prouver que tu as accepté de recevoir nos courriels.</li>
      </ul>
      <p>On n'utilise pas tes données pour autre chose. On ne les vend pas et on ne les loue pas.</p>

      <h2>Les allergies</h2>
      <p>
        Une allergie est un renseignement de santé. On la demande seulement avec ton accord exprès, dans le
        questionnaire, et tu peux laisser le champ vide. On l'utilise uniquement pour adapter ton plan. Tu peux la
        modifier ou la retirer en tout temps.
      </p>
      <p>
        Un plan ne remplace jamais la lecture des étiquettes. Lis toujours l'étiquette de chaque produit avant de
        l'acheter ou de le cuisiner.
      </p>

      <h2>Avec qui on les partage</h2>
      <p>Pour faire fonctionner le service, on utilise deux fournisseurs :</p>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Fournisseur</th>
              <th scope="col">Ce qu'il fait</th>
              <th scope="col">Où</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Brevo</th>
              <td>Garde la liste des courriels et envoie les messages</td>
              <td>Entreprise française, données hébergées en Europe</td>
            </tr>
            <tr>
              <th scope="row">Vercel</th>
              <td>Héberge le site</td>
              <td>États-Unis</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ces fournisseurs peuvent donc traiter tes données hors du Québec. On peut aussi communiquer des renseignements
        si la loi l'exige.
      </p>

      <h2>Combien de temps on les garde</h2>
      <p>
        Tant que tu es abonné. Après ton désabonnement, on supprime tes réponses au questionnaire dans les 30 jours. On
        peut garder ton adresse courriel seule, sur une liste de blocage, pour ne plus jamais t'écrire.
      </p>

      <h2>Tes droits</h2>
      <p>En tout temps, tu peux :</p>
      <ul>
        <li>savoir quels renseignements on a sur toi et en obtenir une copie;</li>
        <li>les faire corriger;</li>
        <li>retirer ton consentement et te désabonner;</li>
        <li>demander qu'on les supprime.</li>
      </ul>
      <p>
        Pour te désabonner, utilise le lien au bas de chaque courriel.
        {courriel ? <> Pour toute autre demande, écris à {courriel}.</> : null} On répond dans les 30 jours.
      </p>
      <p>
        Si tu n'es pas satisfait de notre réponse, tu peux t'adresser à la Commission d'accès à l'information du Québec
        (<a href="https://www.cai.gouv.qc.ca">cai.gouv.qc.ca</a>).
      </p>

      <h2>Nos courriels</h2>
      <p>
        On t'envoie seulement ce que tu as demandé : ton plan du jeudi et les messages liés au service. Chaque courriel
        contient notre adresse postale et un lien de désabonnement.
      </p>

      <h2>Témoins et suivi</h2>
      <p>
        Le site n'affiche aucune publicité et n'utilise pas d'outil qui te suit d'un site à l'autre. Notre hébergeur
        peut enregistrer des données techniques (adresse IP, type d'appareil) pour assurer la sécurité et le bon
        fonctionnement du site.
      </p>
      <p>
        Pendant ton inscription, ton adresse courriel est gardée temporairement dans la mémoire de ton navigateur pour
        passer à l'étape suivante. Elle est effacée à la fin du parcours ou à la fermeture de l'onglet.
      </p>

      <h2>Sécurité</h2>
      <p>
        Les échanges avec le site sont chiffrés. L'accès à la liste de courriels est protégé et limité. Si un incident
        touchait tes renseignements et présentait un risque sérieux, on t'en avertirait et on aviserait la Commission
        d'accès à l'information.
      </p>

      <h2>Pour qui</h2>
      <p>Le service s'adresse aux adultes.</p>

      <h2>Si cette page change</h2>
      <p>Si on la modifie de façon importante, on te le dit par courriel.</p>

      <p>
        <Link href="/qui-sommes-nous" className="link">
          Qui est derrière Menus Circulaire
        </Link>
      </p>
    </Legal>
  );
}
