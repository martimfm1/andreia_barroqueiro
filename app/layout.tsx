import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: {
    default: "Andreia Barroqueiro | Cabeleireiro e Estética em Caldas de São Jorge",
    template: "%s | Andreia Barroqueiro",
  },
  description:
    "Descobre o Andreia Barroqueiro Cabeleireiro e Estética em Caldas de São Jorge. Cuidado de cabelo, unhas e pestanas. Contacta-nos para informações e marcações.",
  applicationName: "Andreia Barroqueiro — Cabeleireiro e Estética",
  keywords: [
    "cabeleireiro Caldas de São Jorge",
    "salão de beleza Caldas de São Jorge",
    "cabeleireiro e estética Santa Maria da Feira",
    "unhas e pestanas Caldas de São Jorge",
  ],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Andreia Barroqueiro — Cabeleireiro e Estética",
    title: "Andreia Barroqueiro | Cabeleireiro e Estética",
    description: "Um espaço dedicado à beleza, ao cuidado e à atenção aos detalhes em Caldas de São Jorge.",
  },
  twitter: {
    card: "summary",
    title: "Andreia Barroqueiro | Cabeleireiro e Estética",
    description: "Um espaço dedicado à beleza, ao cuidado e à atenção aos detalhes em Caldas de São Jorge.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT">
      <body className={cormorant.variable + " " + dmSans.variable}>
        <a className="skip-link" href="#conteudo">Saltar para o conteúdo</a>
        <SiteHeader />
        <main id="conteudo">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
