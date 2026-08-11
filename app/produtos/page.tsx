import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CatalogClient } from "@/components/CatalogClient";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "Produtos e inspirações", description: "Conheça toppers, lembrancinhas, cenários, amigurumis e personalizados da Criative May." };

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ categoria?: string; category?: string }> }) {
  const params = await searchParams;
  return <><Header /><main><section className="border-b border-line bg-[#f4edf3]"><div className="container-shell py-14 sm:py-20"><p className="eyebrow">Catálogo digital</p><h1 className="mt-3 font-display text-4xl text-ink sm:text-6xl">Encontre sua inspiração</h1><p className="section-copy">Veja as possibilidades e abra um item para contar como gostaria de personalizá-lo.</p></div></section><section className="container-shell pb-20"><CatalogClient initialCategory={params.categoria ?? params.category ?? "todos"} /><p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-5 text-muted">{siteConfig.businessNotice}</p></section></main><Footer /><FloatingWhatsApp /></>;
}

