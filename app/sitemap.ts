import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/produtos", "/orcamento"].map((route) => ({ url: `${siteConfig.siteUrl}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : .8 }));
  return [...routes, ...products.map((product) => ({ url: `${siteConfig.siteUrl}/produtos/${product.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: .7 }))];
}

