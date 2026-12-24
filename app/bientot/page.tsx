import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menus Circulaire",
  description: "Menus Circulaire prépare un courriel hebdomadaire de soupers bâtis avec les rabais des circulaires.",
  robots: { index: false, follow: false },
};

/** Page d'attente du domaine menucirculaire.ca. Volontairement seule : aucun
 *  en-tête, aucun pied de page, aucun lien, aucun formulaire, aucune collecte.
 *  Le site complet reste servi sur l'adresse vercel.app. */
export default function Bientot() {
  return (
    <main className="soon">
      <div className="soon__in">
        <img className="soon__brand" src="/assets/logo/logo-1-ligne.svg" alt="Menu Circulaire" width={1001} height={126} />
        <h1 className="soon__title">Tes soupers, à partir des rabais.</h1>
        <p className="soon__lead">
          Menus Circulaire prépare un courriel chaque jeudi : 5 soupers à partir des rabais d&apos;épicerie, avec la
          liste d&apos;achats et le coût estimé.
        </p>
        <p className="soon__status">Site en développement. Lancement bientôt à Québec.</p>
        <p className="soon__en" lang="en">
          Menus Circulaire is a weekly meal planning service based on grocery flyer specials, launching soon in Quebec
          City.
        </p>
      </div>
    </main>
  );
}
