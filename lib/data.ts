/** Le site et ses forfaits. Les semaines de menus vivent dans content/semaines (voir lib/semaines.ts). */

export const site = {
  name: "Menus Circulaire",
  url: "https://menuscirculaire.ca",
  email: "antoine.lemieux10@gmail.com",
  /** À remplir avant le lancement. Les phrases qui en dépendent ne s'affichent
   *  pas tant que la valeur est vide : aucun crochet ne doit paraître au rendu. */
  formeJuridique: "",
  adressePostale: "",
};

/** La palette en hexadécimal, pour le code qui ne peut pas lire une variable CSS.
 *  Les effets HorizonX analysent cette valeur avec hexA() et l'envoient au
 *  nuanceur WebGL : leur passer var(--butter) casse l'effet et son affiche de
 *  repli. Ces valeurs doivent rester identiques aux tokens de :root dans
 *  app/globals.css. */
export const palette = {
  paper: "#fbf5ec",
  ink: "#23201c",
  tomato: "#c9461f",
  sage: "#2f4a3a",
  butter: "#f7dc86",
  blush: "#f3dccd",
} as const;

export const plans = [
  {
    id: "gratuit",
    name: "Gratuit",
    price: "0 $",
    sub: "pour toujours",
    pitch: "Le menu public de la semaine, chaque jeudi.",
    items: [
      "5 soupers pour 4 personnes",
      "Maxi, Super C, IGA, Metro et Provigo",
      "Liste d'épicerie par magasin",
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
      "Aliments détestés retirés",
      "Soupers de 20, 30 ou 45 minutes",
      "1 souper à remplacer par semaine",
    ],
  },
  {
    id: "sur-mesure",
    /** Pas de paiement branché : le forfait s'affiche comme à venir, sans action d'achat. */
    aVenir: true,
    name: "Sur mesure",
    price: "8,99 $",
    sub: "par mois, ou 79 $ par an",
    pitch: "Pour les régimes et les familles qui mangent différemment.",
    items: [
      "Tout l'Essentiel",
      "Végé, végane, keto, halal",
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
    a: "Maxi, Super C, IGA, Metro et Provigo pour commencer. D'autres bannières suivront selon la demande.",
  },
  {
    q: "Et mes allergies?",
    a: "On ne demande pas tes allergies pour l'instant, et nos menus ne sont pas adaptés aux allergies. Lis toujours l'étiquette de chaque produit avant de l'acheter ou de le cuisiner.",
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
