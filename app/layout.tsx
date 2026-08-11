import type { Metadata, Viewport } from "next";
import { BudgetProvider } from "@/hooks/useBudget";
import { siteConfig } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: "Criative May | Decorações e personalizados", template: "%s | Criative May" },
  description: "Decorações e personalizados feitos especialmente para transformar seus momentos em lembranças únicas.",
  keywords: ["decoração de festa", "personalizados", "topper de bolo", "lembrancinhas", "amigurumi"],
  openGraph: { title: "Criative May — Sua festa, do seu jeito", description: "Catálogo de decorações e personalizados para festas.", locale: "pt_BR", type: "website", images: [{ url: "/images/logo/criative-may.png", width: 1254, height: 1254, alt: "Criative May" }] },
  icons: { icon: "/images/logo/criative-may.png", apple: "/images/logo/criative-may.png" },
};
export const viewport: Viewport = { themeColor: "#fffaf4", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><BudgetProvider>{children}</BudgetProvider></body></html>;
}
