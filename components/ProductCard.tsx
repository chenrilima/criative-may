import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/whatsapp";
import { getCategoryById } from "@/data/products";
import { VisualPlaceholder } from "./VisualPlaceholder";
import { PhotoCarousel } from "./PhotoCarousel";
import { ProductQuote } from "./ProductQuote";
export function ProductCard({ product }: { product: Product }) {
 return <article id={`product-${product.categoryId}`} tabIndex={-1} className="product-card overflow-hidden rounded-[1.6rem] border border-line bg-white shadow-soft"><div className="relative aspect-[4/3] overflow-hidden">{product.images.length ? <PhotoCarousel images={product.images} label={product.name}/> : <VisualPlaceholder label={product.name} accent={product.accent} className="h-full"/>}</div><div className="p-5"><p className="eyebrow">{getCategoryById(product.categoryId)}</p><h3 className="mt-2 font-display text-2xl"><Link href={`/produtos/${product.slug}`}>{product.name}</Link></h3><p className="mt-3 font-semibold">{formatPrice(product.price)}</p>{product.productionDays && <p className="mt-1 text-sm text-muted">Tempo de produção: {product.productionDays} dias</p>}<p className="mt-3 text-sm leading-6 text-muted">{product.shortDescription}</p><ProductQuote product={product}/></div></article>;
}
