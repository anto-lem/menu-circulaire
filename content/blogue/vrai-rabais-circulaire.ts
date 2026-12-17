import type { Article } from "@/lib/blogue";

const article: Article = {
  slug: "reperer-un-vrai-rabais-circulaire",
  title: "Comment repérer un vrai rabais dans la circulaire",
  h1: "Repérer un vrai rabais dans la circulaire",
  description:
    "Prix au kilo, format, limite par client, prix membre : la méthode pour savoir si un rabais de la circulaire d'épicerie en vaut vraiment la peine.",
  motCle: "vrai rabais circulaire",
  categorie: "Économiser",
  date: "2026-12-17",
  minutes: 5,
  image: "/assets/plats/mercredi.jpg",
  imageAlt: "Cari de poulet au lait de coco dans une cocotte, riz dans un plat en verre",
  chapeau: "Un gros pourcentage ne veut pas dire une bonne affaire. Cinq vérifications pour trier les rabais en deux minutes.",
  blocs: [
    {
      t: "p",
      x: "Chaque jeudi, les circulaires de Maxi, Super C, IGA, Metro et Provigo affichent des dizaines de prix en rouge. Une partie seulement sont de vraies aubaines. Les autres sont des prix réguliers bien présentés, des formats qui gonflent la facture ou des offres réservées aux membres. Voici comment faire le tri.",
    },
    { t: "h2", x: "1. Compare le prix à l'unité, pas le prix affiché", id: "prix-unite" },
    {
      t: "p",
      x: "Le prix affiché dépend du format. Ce qui compte, c'est le prix **au kilo, à la livre ou au litre**. La plupart des étiquettes en magasin l'indiquent en petit. Dans la circulaire, fais le calcul : prix divisé par le poids. Un paquet « 2 pour 7 $ » de 300 g revient à 11,67 $ le kilo, ce qui n'est pas forcément moins cher qu'un grand format au prix régulier.",
    },
    { t: "h2", x: "2. Connais tes prix repères", id: "prix-reperes" },
    {
      t: "p",
      x: "Un vrai rabais se juge par rapport au prix que tu paies d'habitude. Note pendant quelques semaines le prix des 10 produits que tu achètes le plus souvent : poulet, bœuf haché, œufs, lait, fromage, pâtes, riz, patates, oignons, pommes. Tu sauras vite reconnaître un prix qui descend vraiment sous la normale.",
    },
    {
      t: "note",
      x: "Astuce : les rabais sur les viandes reviennent souvent par cycles. Quand ta protéine préférée passe sous ton prix repère, c'est le moment d'en acheter pour deux semaines et d'en congeler une partie.",
    },
    { t: "h2", x: "3. Lis les petites lignes", id: "petites-lignes" },
    {
      t: "ul",
      items: [
        "**Limite par client** : un prix très bas est parfois limité à quelques unités.",
        "**Prix membre** : certains rabais exigent une carte ou une application de fidélité.",
        "**Achat multiple** : « 2 pour » ne t'oblige pas toujours à en prendre deux. Vérifie la mention en magasin.",
        "**Dates** : les circulaires d'épicerie vont en général du jeudi au mercredi. Certains rabais ne durent que quelques jours.",
      ],
    },
    { t: "h2", x: "4. Demande-toi si tu vas vraiment l'utiliser", id: "utiliser" },
    {
      t: "p",
      x: "Le rabais le plus cher, c'est celui qui finit à la poubelle. Avant d'acheter, associe chaque produit à un souper précis de la semaine. C'est exactement ce que fait un [plan de soupers bâti avec la circulaire](/blogue/planifier-soupers-semaine-circulaire) : chaque article en rabais a déjà sa recette.",
    },
    { t: "h2", x: "5. Calcule le coût par portion", id: "cout-portion" },
    {
      t: "p",
      x: "Le dernier test : combien coûte une portion du souper complet? Un bon rabais sur un ingrédient perd son intérêt si le reste de la recette coûte cher. On t'explique la méthode dans [comment calculer le coût par portion](/blogue/calculer-cout-par-portion).",
    },
    {
      t: "p",
      x: "Ces vérifications, on les fait pour toi chaque semaine. Les [soupers de la semaine](/semaine) n'utilisent que les rabais qui passent ces tests, et le prix en magasin a toujours le dernier mot.",
    },
  ],
  faq: [
    {
      q: "Un rabais de 50 % est-il toujours une bonne affaire?",
      a: "Non. Le pourcentage est calculé sur un prix régulier fixé par le magasin. Compare plutôt le prix au kilo ou au litre avec ce que tu paies d'habitude.",
    },
    {
      q: "Les prix de la circulaire sont-ils les mêmes dans toutes les succursales?",
      a: "Pas toujours. Les prix et les quantités peuvent varier selon la succursale et la région. Le prix affiché en magasin a le dernier mot.",
    },
  ],
  lies: ["calculer-cout-par-portion", "planifier-soupers-semaine-circulaire"],
};

export default article;
