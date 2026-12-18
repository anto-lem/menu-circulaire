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
  robots: { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FBF5EC",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CA">
      <body>
        {/* Les effets HorizonX sont en ssr: false : sans JavaScript ils ne rendent
            rien et leur hauteur réservée laisserait des écrans de vide. */}
        <noscript>
          <style>{".hx-slot{min-height:0!important}"}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                name: site.name,
                url: site.url,
                logo: `${site.url}/assets/favicon.svg`,
                email: site.email,
                areaServed: { "@type": "AdministrativeArea", name: "Québec" },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: site.name,
                url: site.url,
                inLanguage: "fr-CA",
              },
            ]),
          }}
        />
      </body>
    </html>
  );
}
