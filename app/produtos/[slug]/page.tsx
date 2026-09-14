import type { Metadata } from "next";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { VisualPlaceholder } from "@/components/VisualPlaceholder";
import { ProductCustomizer } from "@/components/ProductCustomizer";
import { ProductCard } from "@/components/ProductCard";
import { getCategoryById, getProductBySlug, products } from "@/data/products";
import { formatPrice } from "@/utils/whatsapp";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const product = getProductBySlug(slug); return product ? { title: product.name, description: product.shortDescription } : {}; }

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const product = getProductBySlug(slug); if (!product) notFound(); const related = products.filter((item) => item.categoryId === product.categoryId && item.id !== product.id).slice(0, 3);
  return <><Header /><main><div className="container-shell py-7"><Link href="/produtos" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-deep"><ArrowLeft size={17} /> Voltar ao catálogo</Link><div className="mt-5 grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12"><div><div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-white">{product.images.length ? <PhotoCarousel images={product.images} label={product.name} priority /> : <VisualPlaceholder label={product.name} accent={product.accent} className="h-full" />}</div><div className="mt-4 rounded-2xl border border-dashed border-line bg-white p-4 text-sm leading-6 text-muted">Fotografias dos trabalhos desta categoria. Os detalhes da sua criação serão combinados no atendimento.</div></div><div className="lg:py-4"><p className="eyebrow">{getCategoryById(product.categoryId)}</p><h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{product.name}</h1><p className="mt-5 text-lg leading-8 text-muted">{product.description}</p><div className="my-7 flex items-center justify-between rounded-2xl bg-white p-4"><div><p className="text-xs text-muted">Valor</p><p className="text-lg font-bold text-ink">{formatPrice(product.price)}</p></div>{product.productionDays && <p className="text-sm text-muted">Tempo de produção: {product.productionDays} dias</p>}<ShieldCheck className="text-brand-deep" /></div><div className="rounded-[1.6rem] border border-line bg-white p-5 shadow-soft sm:p-7"><h2 className="font-display text-2xl text-ink">Conte como você imagina</h2><p className="mb-6 mt-2 text-sm leading-6 text-muted">Preencha apenas o que já souber. Os detalhes finais serão conversados pelo WhatsApp.</p><ProductCustomizer product={product} /></div><p className="mt-4 flex gap-2 text-xs leading-5 text-muted"><MessageCircle size={16} className="shrink-0" /> O envio não confirma pedido, valor ou disponibilidade.</p></div></div>{related.length > 0 && <section className="section-space"><h2 className="section-title">Você também pode gostar</h2><div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}</div></main><Footer /><FloatingWhatsApp /></>;
}
