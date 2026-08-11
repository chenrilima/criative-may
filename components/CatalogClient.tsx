"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function CatalogClient({ initialCategory = "todos" }: { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const visible = useMemo(() => products.filter((product) => (category === "todos" || product.categoryId === category) && (!query || `${product.name} ${product.shortDescription} ${product.tags.join(" ")}`.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR")))), [category, query]);
  return <><div className="mt-8 rounded-[1.5rem] border border-line bg-white p-4 shadow-soft"><label htmlFor="catalog-search" className="relative block"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={19} /><span className="sr-only">Buscar no catálogo</span><input id="catalog-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por produto, tema ou ideia" className="field-input pl-11" /></label><div className="scrollbar-none mt-4 flex gap-2 overflow-x-auto pb-1" aria-label="Filtrar por categoria"><button onClick={() => setCategory("todos")} className={`filter-pill ${category === "todos" ? "filter-pill-active" : ""}`}>Todos</button>{categories.map((item) => <button key={item.id} onClick={() => setCategory(item.id)} className={`filter-pill ${category === item.id ? "filter-pill-active" : ""}`}>{item.name}</button>)}</div></div>
    <div className="mt-8 flex items-center gap-2 text-sm text-muted"><SlidersHorizontal size={16} />{visible.length} {visible.length === 1 ? "resultado" : "resultados"}</div>
    {visible.length ? <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="my-12 rounded-[1.5rem] border border-dashed border-line bg-white p-10 text-center"><h2 className="font-display text-2xl">Nenhuma inspiração encontrada</h2><p className="mt-2 text-muted">Tente outro termo ou veja todas as categorias.</p><button onClick={() => { setCategory("todos"); setQuery(""); }} className="button-secondary mt-5">Limpar filtros</button></div>}</>;
}

