import type { Article } from "@/lib/blogue";

const article: Article = {
  slug: "quand-sortent-les-circulaires",
  title: "Quand sortent les circulaires d'épicerie au Québec?",
  h1: "Quand sortent les circulaires au Québec?",
  description:
    "Les circulaires de Maxi, Super C, IGA, Metro et Provigo vont en général du jeudi au mercredi. Ce qu'il faut savoir pour planifier ton épicerie.",
  motCle: "circulaire de la semaine",
  categorie: "Guides",
  date: "2026-12-17",
  minutes: 3,
  image: "/assets/plats/vendredi.jpg",
  imageAlt: "Filets de saumon et quartiers de patates sur une plaque, salade de concombres",
  chapeau: "Les rabais changent chaque semaine, mais pas n'importe quand. Le calendrier à connaître pour ne rien manquer.",
  blocs: [
    {
      t: "p",
      x: "Au Québec, la plupart des grandes épiceries suivent le même rythme : **la semaine de rabais va du jeudi au mercredi**. C'est le cas des circulaires de Maxi, Super C, IGA, Metro et Provigo. La date exacte est toujours imprimée sur la circulaire : vérifie-la avant de partir.",
    },
    { t: "h2", x: "Quand peut-on consulter la circulaire?", id: "consulter" },
    {
      t: "p",
      x: "Les circulaires sont souvent mises en ligne quelques jours avant le début des rabais, sur le site ou l'application de chaque épicerie. C'est le bon moment pour planifier tes soupers : tu connais les prix avant d'arriver au magasin. Chez nous, on lit les nouvelles circulaires dès qu'elles sortent et ton plan arrive le jeudi, au début de la semaine de rabais.",
    },
    { t: "h2", x: "Les exceptions à connaître", id: "exceptions" },
    {
      t: "ul",
      items: [
        "**Les rabais de quelques jours** : certaines offres ne valent que pour la fin de semaine ou deux ou trois jours. La circulaire l'indique.",
        "**Les jours fériés et les Fêtes** : le calendrier peut changer. Vérifie les dates sur la circulaire.",
        "**Costco** : ses rabais ne suivent pas le rythme hebdomadaire. Ils durent souvent plusieurs semaines, avec parfois deux dates de fin.",
        "**Les prix membres** : certains rabais exigent une carte ou une application de fidélité.",
      ],
    },
    { t: "h2", x: "Pourquoi le jeudi compte", id: "jeudi" },
    {
      t: "p",
      x: "Le premier jour de la semaine de rabais, les tablettes sont pleines. Les meilleurs prix sur la viande partent parfois vite. Si tu peux, fais ton épicerie entre le jeudi et la fin de semaine, avec ta liste en main. Pour bâtir cette liste, suis notre méthode pour [planifier tes soupers avec la circulaire](/blogue/planifier-soupers-semaine-circulaire).",
    },
    {
      t: "p",
      x: "Tu veux voir ce que donnent les rabais de cette semaine en soupers? Ils sont sur [la page de la semaine](/semaine), et les semaines précédentes restent dans [les archives](/semaines).",
    },
  ],
  faq: [
    {
      q: "Quel jour commencent les rabais des circulaires au Québec?",
      a: "Pour la plupart des grandes épiceries, la semaine de rabais commence le jeudi et se termine le mercredi suivant. La date exacte est indiquée sur chaque circulaire.",
    },
    {
      q: "Les circulaires de Costco suivent-elles le même calendrier?",
      a: "Non. Les rabais de Costco durent généralement plusieurs semaines et ne suivent pas le cycle du jeudi au mercredi.",
    },
  ],
  lies: ["planifier-soupers-semaine-circulaire", "reperer-un-vrai-rabais-circulaire"],
};

export default article;
