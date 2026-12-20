import type { Article } from "@/lib/blogue";

const article: Article = {
  slug: "calculer-cout-par-portion",
  title: "Comment calculer le coût par portion d'un souper",
  h1: "Calculer le coût par portion d'un souper",
  description:
    "La méthode simple pour savoir combien coûte vraiment une portion de souper, avec un exemple chiffré tiré des rabais de la circulaire.",
  motCle: "coût par portion",
  categorie: "Guides",
  date: "2026-12-17",
  minutes: 4,
  image: "/assets/plats/lundi.jpg",
  imageAlt: "Cuisses de poulet rôties sur une plaque avec patates et carottes, vue du dessus",
  chapeau: "Une seule division te dit si un souper est vraiment économique. Voici comment la faire, avec un exemple réel.",
  blocs: [
    {
      t: "p",
      x: "Le prix total de l'épicerie ne dit pas grand-chose. Ce qui permet de comparer deux soupers, c'est le **coût par portion** : ce que coûte une assiette. La formule tient en une ligne.",
    },
    { t: "h2", x: "La formule", id: "formule" },
    {
      t: "p",
      x: "Coût par portion = coût des ingrédients utilisés ÷ nombre de portions.",
    },
    {
      t: "p",
      x: "Le piège est dans les mots « ingrédients utilisés ». Si tu achètes un sac de 10 lb de patates et que la recette en prend 1,5 lb, seule cette partie compte pour ce souper. Le reste servira à d'autres repas.",
    },
    { t: "h2", x: "Un exemple chiffré", id: "exemple" },
    {
      t: "p",
      x: "Prenons les cuisses de poulet rôties de notre semaine du 17 au 23 décembre, pour 4 personnes, aux prix de la circulaire :",
    },
    {
      t: "ul",
      items: [
        "Cuisses de poulet, 4 lb à 1,85 $/lb : 7,40 $",
        "Pommes de terre, sac de 10 lb : 1,88 $ (le sac sert aussi mardi et vendredi)",
        "Carottes, sac de 3 lb : 0,99 $",
      ],
    },
    {
      t: "p",
      x: "En comptant les articles achetés pour ce souper, on arrive à {{total:lundi}} pour 4, soit environ **{{portion:lundi}} la portion**. Si on ne comptait que la part de patates utilisée, le coût serait encore plus bas. Nous, on compte l'achat complet le premier soir où il sert, pour que le total de la semaine corresponde à ta facture.",
    },
    { t: "h2", x: "Ce qu'on compte et ce qu'on ne compte pas", id: "quoi-compter" },
    {
      t: "ul",
      items: [
        "**On compte** les articles achetés pour la recette, au prix payé.",
        "**On ne compte pas** les ingrédients de base du garde-manger : huile, sel, poivre, épices. Ils coûtent quelques sous par repas.",
        "**On compte avant taxes** : la plupart des aliments de base ne sont pas taxés au Québec, mais certains produits le sont.",
      ],
    },
    {
      t: "note",
      x: "Pour comparer des soupers d'une semaine à l'autre, garde toujours la même méthode. C'est la constance qui rend le chiffre utile.",
    },
    { t: "h2", x: "À quoi ça sert, concrètement", id: "utilite" },
    {
      t: "p",
      x: "Le coût par portion te permet de choisir entre deux recettes, de repérer les soupers qui font grimper la facture et de vérifier si un rabais en vaut la peine. Il complète bien la méthode pour [repérer un vrai rabais](/blogue/reperer-un-vrai-rabais-circulaire).",
    },
    {
      t: "p",
      x: "Chaque semaine, on affiche ce chiffre pour tous nos soupers. Regarde ceux de [cette semaine](/semaine).",
    },
  ],
  faq: [
    {
      q: "Est-ce qu'on compte le prix des épices et de l'huile?",
      a: "Dans notre méthode, non : ces ingrédients de base coûtent quelques sous par repas et durent des semaines. On les liste quand même dans chaque recette.",
    },
    {
      q: "Le coût par portion inclut-il les taxes?",
      a: "On calcule avant taxes, avec les prix de la circulaire. Le prix en magasin a toujours le dernier mot.",
    },
  ],
  lies: ["reperer-un-vrai-rabais-circulaire", "soupers-pas-chers-famille"],
};

export default article;
