import Link from "next/link";
import { Footer, Header } from "@/components/Site";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="contenu" className="wrap page prose">
        <h1 className="h1">Cette page n'est pas au menu.</h1>
        <p>
          <Link href="/" className="link">Retour à l'accueil</Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
