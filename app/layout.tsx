import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/figtree";
import "./globals.css";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Menus Circulaire · Soupers de la semaine avec les rabais de la circulaire",
    template: "%s · Menus Circulaire",
  },
  description:
    "Chaque jeudi, 5 soupers pas chers montés avec les rabais de Maxi, Super C, IGA, Metro et Provigo. Recettes simples, liste d'épicerie par magasin et coût total.",
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName: site.name,
    images: ["/assets/cover.jpg"],
  },
  icons: { icon: "/assets/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#FBF5EC",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA">
      <body>{children}</body>
    </html>
  );
}
