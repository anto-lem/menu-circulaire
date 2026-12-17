import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { site } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Conditions d'utilisation",
  description:
    "Les conditions du service Menus Circulaire : plans de soupers, abonnements, renouvellement et responsabilité.",
  path: "/conditions",
});

export default function Page() {
  return (
    <Legal title="Conditions d'utilisation">
      <h2>Le service</h2>
      <p>
        Menus Circulaire propose des plans de soupers bâtis à partir des rabais des circulaires. Les recettes, listes
        et coûts sont des estimations pour planifier ton épicerie.
      </p>
      <h2>Abonnements</h2>
      <p>
        Les forfaits payants se renouvellent automatiquement à la fin de chaque période. Tu peux annuler en tout temps
        ; l'accès reste actif jusqu'à la fin de la période payée. Les prix sont en dollars canadiens, taxes en sus.
      </p>
      <h2>Responsabilité</h2>
      <p>
        Vérifie les prix en magasin et les allergènes sur les étiquettes. Nous ne sommes pas responsables d'un écart de
        prix ou d'un ingrédient modifié par un fabricant.
      </p>
      <h2>Contact</h2>
      <p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </Legal>
  );
}
