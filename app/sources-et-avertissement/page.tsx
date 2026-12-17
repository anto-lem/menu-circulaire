import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Sources et avertissement",
  description: "D'où viennent les prix de Menus Circulaire, et ce qu'il faut vérifier en magasin.",
  path: "/sources-et-avertissement",
});

export default function Page() {
  return (
    <Legal title="Sources et avertissement">
      <h2>D'où viennent les prix</h2>
      <p>
        Les prix viennent des circulaires publiques de la semaine des épiceries couvertes. Ils valent du jeudi au
        mercredi suivant et peuvent varier selon la succursale, la région, les programmes de fidélité et les quantités
        disponibles. Le prix affiché en magasin a toujours le dernier mot.
      </p>
      <h2>Coût par portion</h2>
      <p>
        Le coût d'un souper additionne les articles en rabais qu'il utilise, au prix de la circulaire, avant taxes. Les
        ingrédients de base du garde-manger (huile, sel, épices) ne sont pas comptés.
      </p>
      <h2>Allergies et santé</h2>
      <p>
        On retire de tes menus les aliments que tu nous indiques. Les recettes ne remplacent pas un avis médical ou
        nutritionnel. Lis toujours les étiquettes et la liste des allergènes sur l'emballage : les formats et
        ingrédients changent sans préavis.
      </p>
      <h2>Marques</h2>
      <p>
        Maxi, Super C, IGA et les autres marques citées appartiennent à leurs propriétaires. Leur mention ne veut pas
        dire qu'elles commanditent ou approuvent Menus Circulaire.
      </p>
    </Legal>
  );
}
