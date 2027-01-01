import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import brand from "../../images/shop.t.airforce/logo.jpg";
import "./globals.css";

const description = "Nike Air Force 1 à 50 € et Adidas Samba à 55 €. Découvre les paires de Shop T. Airforce et commande sur Opla, avec livraison partout en France.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shoptairforce.pages.dev"),
  title: "Shop T. Airforce — Air Force 1 & Adidas Samba",
  description,
  alternates: { canonical: "/" },
  icons: { icon: brand.src },
  openGraph: { type: "website", locale: "fr_FR", title: "Shop T. Airforce", description, images: [brand.src] },
};

export const viewport: Viewport = { themeColor: "#0b1425", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fr"><body id="haut">{children}</body></html>;
}
