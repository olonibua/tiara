import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import CrownDefs from "./components/CrownDefs";
import ScrollEffects from "./components/ScrollEffects";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tiara Shades — Hair & Beauty Salon by Nesrin | New Islington, Manchester",
  description:
    "A boutique hair & beauty salon by Nesrin. Cutting, colour, brows, makeup & more — refined craft in a calm, luxurious setting in New Islington, Manchester.",
  openGraph: {
    title: "Tiara Shades — Hair & Beauty Salon by Nesrin",
    description:
      "A boutique hair & beauty salon by Nesrin in New Islington, Manchester.",
    images: ["/preview-gold-icon.png"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <ScrollEffects />
        <CrownDefs />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
