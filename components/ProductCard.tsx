import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/whatsapp";
import { getCategoryById } from "@/data/products";
import { VisualPlaceholder } from "./VisualPlaceholder";

export function ProductCard({ product }: { product: Product }) {
  return <article className="group overflow-hidden rounded-[1.6rem] border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card">
    <Link href={`/produtos/${product.slug}`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-pink">
      <div className="relative aspect-[4/3] overflow-hidden">{product.images[0] ? <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" /> : <VisualPlaceholder label={product.name} accent={product.accent} className="h-full" />}</div>
      <div className="p-5"><p className="eyebrow">{getCategoryById(product.categoryId)}</p><h3 className="mt-2 font-display text-2xl text-ink">{product.name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-muted">{product.shortDescription}</p><div className="mt-5 flex items-end justify-between gap-3"><div><p className="text-xs text-muted">Valor</p><p className="font-semibold text-ink">{formatPrice(product.price)}</p></div><span className="inline-flex items-center gap-1 text-sm font-bold text-brand-deep">Quero algo parecido <ArrowUpRight size={16} /></span></div></div>
    </Link>
  </article>;
}

