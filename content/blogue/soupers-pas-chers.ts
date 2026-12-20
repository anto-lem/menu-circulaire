import type { Article } from "@/lib/blogue";

const article: Article = {
  slug: "soupers-pas-chers-famille",
  title: "Soupers pas chers pour une famille : nos idées de la semaine",
  h1: "Soupers pas chers pour une famille",
  description:
    "Des idées de soupers pas chers pour une famille de 4, montées avec les rabais de la circulaire de la semaine, avec le prix de chaque souper.",
  motCle: "souper pas cher famille",
  categorie: "Économiser",
  date: "2026-12-17",
  minutes: 4,
  image: "/assets/plats/jeudi.jpg",
  imageAlt: "Pâtes gratinées au fromage, sauce tomate et bacon dans un plat en verre",
  chapeau: "Des soupers simples, chiffrés, et qui changent chaque semaine avec les rabais.",
  blocs: [
    {
      t: "p",
      x: "Un souper pas cher, ce n'est pas forcément des pâtes tous les soirs. C'est un souper bâti autour de ce qui est en rabais cette semaine, avec des ingrédients qui servent plus d'une fois. Voici nos idées pour la semaine en cours, pour 4 personnes, avec le prix de chacune.",
    },
    { t: "h2", x: "Les soupers de cette semaine", id: "semaine" },
    { t: "semaine" },
    { t: "h2", x: "Ce qui rend ces soupers économiques", id: "pourquoi" },
    {
      t: "ul",
      items: [
        "**Une protéine en rabais par souper** : c'est le poste le plus cher de la facture.",
        "**Des légumes qui se gardent** : patates, carottes, oignons et choux coûtent peu et durent toute la semaine.",
        "**Des ingrédients qui reviennent** : un sac de patates sert à trois soupers.",
        "**Des recettes de 30 minutes** : moins de chances de craquer pour la livraison.",
      ],
    },
    { t: "h2", x: "Nos réflexes pour garder la facture basse", id: "reflexes" },
    {
      t: "ol",
      items: [
        "Commence ta liste par les rabais, pas par les recettes.",
        "Achète la viande en rabais en plus grand format et congèle des portions.",
        "Prévois un souper « vide-frigo » en fin de semaine pour utiliser les restes.",
        "Compare au [coût par portion](/blogue/calculer-cout-par-portion), pas au prix affiché.",
      ],
    },
    {
      t: "p",
      x: "Les idées changent chaque jeudi avec la nouvelle circulaire. Reviens sur cette page ou consulte [toutes les semaines publiées](/semaines).",
    },
  ],
  faq: [
    {
      q: "Combien coûte un souper pas cher pour une famille de 4?",
      a: "Ça dépend des rabais de la semaine. Chaque souper de cette page affiche son prix pour 4, calculé avec les prix de la circulaire, avant taxes.",
    },
    {
      q: "Ces recettes conviennent-elles aux allergies?",
      a: "Non. On ne demande pas tes allergies pour l'instant et nos recettes ne sont pas adaptées aux allergies. Lis toujours l'étiquette de chaque produit avant de l'acheter ou de le cuisiner.",
    },
  ],
  lies: ["planifier-soupers-semaine-circulaire", "calculer-cout-par-portion"],
};

export default article;
