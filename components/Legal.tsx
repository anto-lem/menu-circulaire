import { Footer, Header } from "./Site";

export function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenu" className="wrap page">
        <div className="prose">
          <h1 className="h1">{title}</h1>
          <p className="note">Version provisoire, mise à jour le 16 décembre 2026. Elle sera révisée avant le lancement.</p>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
