import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "./globals.css";
import "./hallmark-refinements.css";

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
const metadataBase =
  siteUrl || (process.env.NODE_ENV === "development" ? "http://localhost:3000" : undefined);
const siteName = "Andreia Barroqueiro — Cabeleireiro e Estética";
const defaultDescription =
  "Cabeleireiro e estética em Caldas de São Jorge, Santa Maria da Feira. Conhece os serviços de cabelo, unhas e pestanas de Andreia Barroqueiro e contacta para marcações.";

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase: new URL(metadataBase) } : {}),
  title: {
    default: "Cabeleireiro e Estética em Caldas de São Jorge | Andreia Barroqueiro",
    template: "%s | Andreia Barroqueiro",
  },
  description: defaultDescription,
  applicationName: siteName,
  category: "beauty",
  alternates: {
    ...(siteUrl ? { canonical: "/" } : {}),
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName,
    title: "Cabeleireiro e Estética em Caldas de São Jorge | Andreia Barroqueiro",
    description: defaultDescription,
    url: siteUrl || undefined,
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Andreia Barroqueiro — Cabeleireiro e Estética em Caldas de São Jorge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cabeleireiro e Estética em Caldas de São Jorge | Andreia Barroqueiro",
    description: defaultDescription,
    images: ["/brand/og-image.png"],
  },
  icons: {
    icon: [{ url: "/brand/IMG_2678.png", type: "image/png" }],
    apple: [{ url: "/brand/IMG_2678.png", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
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
