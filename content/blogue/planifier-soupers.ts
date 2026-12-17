import type { Article } from "@/lib/blogue";

const article: Article = {
  slug: "planifier-soupers-semaine-circulaire",
  title: "Planifier ses soupers de la semaine avec la circulaire",
  h1: "Planifier tes soupers avec la circulaire",
  description:
    "Une méthode en 5 étapes pour bâtir un menu de la semaine économique à partir des rabais de la circulaire, avec une seule épicerie.",
  motCle: "menu de la semaine économique",
  categorie: "Planifier",
  date: "2026-12-17",
  minutes: 6,
  image: "/assets/plats/mardi.jpg",
  imageAlt: "Côtelettes de porc sauce moutarde dans une poêle, choux de Bruxelles rôtis et purée",
  chapeau: "Partir des rabais plutôt que des recettes : c'est ce qui fait la différence sur la facture. Voici la méthode, étape par étape.",
  blocs: [
    {
      t: "p",
      x: "La plupart des gens choisissent leurs recettes, puis vont acheter les ingrédients. Pour économiser, on fait l'inverse : **on part des rabais de la semaine**, puis on choisit les soupers qui les utilisent. Voici la méthode qu'on applique chaque semaine.",
    },
    { t: "h2", x: "Étape 1 : choisis ton épicerie", id: "epicerie" },
    {
      t: "p",
      x: "Courir trois magasins pour sauver quelques dollars coûte du temps et de l'essence. Prends l'épicerie la plus proche, ou deux au maximum si elles sont voisines. Les circulaires sont en ligne : Maxi, Super C, IGA, Metro et Provigo publient les leurs chaque semaine. On a une page par épicerie, par exemple [les rabais de Maxi utilisés dans nos soupers](/epiceries/maxi).",
    },
    { t: "h2", x: "Étape 2 : repère les protéines en rabais", id: "proteines" },
    {
      t: "p",
      x: "La viande, le poisson et le fromage pèsent le plus lourd sur la facture. Commence par là : note les 3 ou 4 protéines les moins chères au kilo cette semaine. Ce sont elles qui décident de tes soupers. Pour savoir si un prix est vraiment bas, vois [comment repérer un vrai rabais](/blogue/reperer-un-vrai-rabais-circulaire).",
    },
    { t: "h2", x: "Étape 3 : associe chaque protéine à un souper simple", id: "soupers" },
    {
      t: "p",
      x: "Pour chaque protéine, choisis une recette que tu connais déjà ou qui se fait en 30 minutes. Des cuisses de poulet en rabais deviennent un poulet rôti sur une plaque. Du porc en rabais devient des côtelettes à la moutarde. Garde les recettes compliquées pour la fin de semaine.",
    },
    { t: "h2", x: "Étape 4 : fais travailler les ingrédients plus d'une fois", id: "restes" },
    {
      t: "p",
      x: "C'est le secret des menus pas chers. Un sac de patates acheté lundi sert aussi mardi en purée et vendredi en quartiers rôtis. Un oignon sert à trois recettes. Prévois au moins un ingrédient qui revient dans deux ou trois soupers.",
    },
    { t: "h2", x: "Étape 5 : fais ta liste par magasin et calcule le total", id: "liste" },
    {
      t: "ol",
      items: [
        "Écris chaque ingrédient avec la quantité dont tu as besoin.",
        "Raye ce que tu as déjà au garde-manger.",
        "Regroupe le reste par magasin et par rayon.",
        "Additionne : tu connais le coût de ta semaine avant de partir.",
      ],
    },
    {
      t: "p",
      x: "Divise ensuite le total par le nombre de portions pour obtenir ton [coût par portion](/blogue/calculer-cout-par-portion).",
    },
    { t: "h2", x: "Exemple : la semaine en cours", id: "exemple" },
    { t: "p", x: "Voici les soupers qu'on a montés avec les rabais de cette semaine :" },
    { t: "semaine" },
    {
      t: "note",
      x: "Si tu n'as pas envie de refaire ce travail chaque semaine, on le fait pour toi : chaque jeudi, un plan de soupers ajusté à ton foyer et à ton épicerie, dans ton courriel.",
    },
  ],
  faq: [
    {
      q: "Quand faut-il planifier ses soupers de la semaine?",
      a: "Le mieux est de planifier quand les nouvelles circulaires sont disponibles, avant le début de la semaine de rabais, qui commence en général le jeudi.",
    },
    {
      q: "Combien de soupers faut-il planifier?",
      a: "Cinq soupers couvrent la semaine de travail pour la plupart des familles. Les restes et un souper improvisé complètent souvent le reste.",
    },
  ],
  lies: ["quand-sortent-les-circulaires", "soupers-pas-chers-famille"],
};

export default article;
