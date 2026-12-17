export type Store = "Maxi" | "Super C" | "IGA";

export interface Line {
  item: string;
  store: Store | null;
  price: number;
}

export interface Meal {
  id: string;
  day: string;
  short: string;
  name: string;
  minutes: string;
  price: number;
  photo: string;
  alt: string;
  lines: Line[];
  pantry: string[];
  steps: string[];
}

export const site = {
  name: "Menus Circulaire",
  url: "https://menuscirculaire.ca",
  email: "bonjour@menuscirculaire.ca",
};

export const week = {
  slug: "2026-12-17",
  label: "du 17 au 23 décembre",
  start: "2026-12-17",
  end: "2026-12-23",
  people: 4,
  total: 58.41,
  perPortion: 2.92,
  stores: [
    { name: "Maxi" as Store, total: 32.22 },
    { name: "Super C" as Store, total: 24.31 },
    { name: "IGA" as Store, total: 1.88 },
  ],
};

export const meals: Meal[] = [
  {
    id: "lundi",
    day: "Lundi",
    short: "Poulet rôti",
    name: "Cuisses de poulet rôties, patates et carottes",
    minutes: "45 min, dont 10 actives",
    price: 10.27,
    photo: "/assets/plats/lundi.jpg",
    alt: "Cuisses de poulet rôties sur une plaque avec patates et carottes, vue du dessus",
    lines: [
      { item: "Cuisses de poulet, 4 lb à 1,85 $/lb", store: "Super C", price: 7.4 },
      { item: "Pommes de terre, sac de 10 lb", store: "IGA", price: 1.88 },
      { item: "Carottes, sac de 3 lb", store: "Maxi", price: 0.99 },
    ],
    pantry: ["2 c. à soupe d'huile", "1 c. à thé de paprika", "Sel et poivre"],
    steps: [
      "Chauffer le four à 425 °F.",
      "Couper 1,5 lb de patates et 4 carottes en gros morceaux.",
      "Tout étaler sur une plaque avec le poulet, l'huile, le paprika, le sel et le poivre.",
      "Cuire 45 minutes, jusqu'à ce que la peau soit dorée et croustillante.",
    ],
  },
  {
    id: "mardi",
    day: "Mardi",
    short: "Porc moutarde",
    name: "Côtelettes de porc à la moutarde, choux de Bruxelles",
    minutes: "30 min",
    price: 8.97,
    photo: "/assets/plats/mardi.jpg",
    alt: "Côtelettes de porc sauce moutarde dans une poêle, choux de Bruxelles rôtis et purée",
    lines: [
      { item: "Côtelettes de porc désossées, 2 lb à 2,99 $/lb", store: "Super C", price: 5.98 },
      { item: "Choux de Bruxelles, 454 g", store: "Super C", price: 2.99 },
      { item: "Patates du sac de lundi", store: null, price: 0 },
    ],
    pantry: ["2 c. à soupe de moutarde de Dijon", "1/2 tasse de bouillon", "Beurre, sel, poivre"],
    steps: [
      "Couper les choux en deux et les rôtir 20 minutes à 425 °F.",
      "Faire bouillir 1,5 lb de patates et les écraser avec du beurre.",
      "Poêler les côtelettes 4 minutes par côté.",
      "Déglacer avec le bouillon et la moutarde, laisser réduire 2 minutes.",
    ],
  },
  {
    id: "mercredi",
    day: "Mercredi",
    short: "Cari coco",
    name: "Cari de poulet au lait de coco et riz",
    minutes: "25 min",
    price: 10.46,
    photo: "/assets/plats/mercredi.jpg",
    alt: "Cari de poulet au lait de coco dans une cocotte, riz dans un plat en verre",
    lines: [
      { item: "Poitrines de poulet, 1,5 lb à 4,99 $/lb", store: "Maxi", price: 7.49 },
      { item: "2 lait de coco, 400 ml à 0,99 $", store: "Super C", price: 1.98 },
      { item: "Oignons, sac de 3 lb", store: "Maxi", price: 0.99 },
    ],
    pantry: ["2 c. à soupe de poudre de cari", "1,5 tasse de riz", "Huile, sel"],
    steps: [
      "Lancer le riz.",
      "Faire revenir 2 oignons émincés dans l'huile.",
      "Ajouter le poulet en cubes et le cari, cuire 5 minutes.",
      "Verser le lait de coco et mijoter 15 minutes.",
    ],
  },
  {
    id: "jeudi",
    day: "Jeudi",
    short: "Pâtes gratinées",
    name: "Pâtes gratinées, sauce tomate et bacon",
    minutes: "25 min",
    price: 13.41,
    photo: "/assets/plats/jeudi.jpg",
    alt: "Pâtes gratinées au fromage, sauce tomate et bacon dans un plat en verre",
    lines: [
      { item: "2 sauces tomate Selection, 680 ml à 1,99 $", store: "Super C", price: 3.98 },
      { item: "Bacon Lafleur", store: "Maxi", price: 4.99 },
      { item: "Fromage en barre, 400 g", store: "Maxi", price: 4.44 },
    ],
    pantry: ["450 g de pâtes courtes"],
    steps: [
      "Cuire les pâtes.",
      "Dorer le bacon coupé en morceaux, ajouter la sauce.",
      "Mélanger aux pâtes dans un plat, couvrir de fromage râpé.",
      "Gratiner 10 minutes sous le gril.",
    ],
  },
  {
    id: "vendredi",
    day: "Vendredi",
    short: "Saumon",
    name: "Saumon au four, patates rôties, concombres",
    minutes: "30 min",
    price: 15.3,
    photo: "/assets/plats/vendredi.jpg",
    alt: "Filets de saumon et quartiers de patates sur une plaque, salade de concombres",
    lines: [
      { item: "Filet de saumon, 1,5 lb à 8,88 $/lb", store: "Maxi", price: 13.32 },
      { item: "Mini concombres, 397 g", store: "Super C", price: 1.98 },
      { item: "Patates du sac de lundi", store: null, price: 0 },
    ],
    pantry: ["Huile, sel, poivre", "1 citron ou un filet de vinaigre"],
    steps: [
      "Couper les patates en quartiers et les rôtir 15 minutes à 400 °F.",
      "Ajouter le saumon assaisonné sur la plaque.",
      "Cuire 12 à 15 minutes.",
      "Trancher les concombres en salade.",
    ],
  },
];

export const plans = [
  {
    id: "gratuit",
    name: "Gratuit",
    price: "0 $",
    sub: "pour toujours",
    pitch: "Le menu public de la semaine, chaque jeudi.",
    items: [
      "5 soupers pour 4 personnes",
      "Maxi, Super C et IGA",
      "Liste d'épicerie par magasin",
      "Allergènes indiqués sur chaque recette",
    ],
  },
  {
    id: "essentiel",
    name: "Essentiel",
    price: "35 $",
    sub: "par an, ou 11,97 $ aux 3 mois",
    pitch: "Ton plan à toi, ajusté à ton foyer.",
    featured: true,
    items: [
      "Portions pour 1 à 8 personnes",
      "3, 5 ou 7 soupers par semaine",
      "Ton épicerie préférée",
      "Allergies et aliments détestés retirés",
      "Soupers de 20, 30 ou 45 minutes",
      "1 souper à remplacer par semaine",
    ],
  },
  {
    id: "sur-mesure",
    name: "Sur mesure",
    price: "8,99 $",
    sub: "par mois, ou 79 $ par an",
    pitch: "Pour les régimes et les familles qui mangent différemment.",
    items: [
      "Tout l'Essentiel",
      "Végé, végane, sans gluten, sans lactose, keto, halal",
      "Plusieurs profils dans le même foyer",
      "Boîtes à lunch du lendemain",
      "Jusqu'à 2 épiceries combinées",
      "Budget maximal par semaine",
    ],
  },
];

export const faq = [
  {
    q: "C'est gratuit?",
    a: "Le menu public de la semaine l'est, pour toujours. Pendant le lancement, le plan personnalisé l'est aussi. Ensuite, l'Essentiel coûte 35 $ par an, taxes en sus, avec 14 jours d'essai.",
  },
  {
    q: "Quelles épiceries sont couvertes?",
    a: "Maxi, Super C et IGA pour commencer. D'autres bannières suivront selon la demande.",
  },
  {
    q: "Et mes allergies?",
    a: "Tu les indiques à l'inscription et on retire ces aliments de tes menus. Lis quand même les étiquettes en magasin : les recettes ne remplacent pas un avis médical.",
  },
  {
    q: "Pourquoi le jeudi?",
    a: "Les rabais en circulaire vont du jeudi au mercredi. Ton plan suit la même semaine.",
  },
  {
    q: "Les prix sont-ils exacts?",
    a: "Ils viennent des circulaires de la semaine. Ils peuvent varier selon la succursale et la région : le prix en magasin a toujours le dernier mot.",
  },
];

export function money(v: number): string {
  return v.toFixed(2).replace(".", ",") + " $";
}

export function splitMoney(v: number): { dollars: string; cents: string } {
  const [d, c] = v.toFixed(2).split(".");
  return { dollars: d, cents: c };
}
