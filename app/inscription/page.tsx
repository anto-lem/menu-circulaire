import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer, Header } from "@/components/Site";
import { Signup } from "./Signup";

export const metadata: Metadata = {
  title: "Recevoir mes menus",
  description: "Inscris-toi gratuitement : chaque jeudi, 5 soupers montés avec les rabais de la circulaire.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="contenu" className="wrap">
        <Suspense>
          <Signup />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
