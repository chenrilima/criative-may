import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/data/site";
import "./globals.css";

const title = "Criative May | Portfólio de decorações e personalizados";
const description = "Conheça os trabalhos da Mayara na Criative May: decorações de festa, lembrancinhas, toppers e amigurumis feitos à mão.";
const shareImage = {
  url: new URL("/images/partilha-cenario-dinossauros.jpg", siteConfig.siteUrl),
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Decoração de aniversário com tema de dinossauros, mesas de doces e balões verdes e laranja",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    siteName: siteConfig.name,
    locale: "pt_BR",
    type: "website",
    url: "/",
    images: [{ ...shareImage, secureUrl: shareImage.url }],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  icons: { icon: "/images/logo/criative-may-cropped.webp", apple: "/images/logo/criative-may.png" },
};

export const viewport: Viewport = { themeColor: "#fffaf4", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
