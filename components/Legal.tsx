import { Footer, Header } from "./Site";

/** Gabarit des pages légales. `maj` affiche la date de dernière mise à jour ;
 *  sans elle, la page est encore marquée comme provisoire. */
export function Legal({ title, maj, children }: { title: string; maj?: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenu" className="wrap page">
        <div className="prose">
          <h1 className="h1">{title}</h1>
          {maj ? (
            <p className="note">Dernière mise à jour : {maj}.</p>
          ) : (
            <p className="note">Version provisoire, mise à jour le 16 décembre 2026. Elle sera révisée avant le lancement.</p>
          )}
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
