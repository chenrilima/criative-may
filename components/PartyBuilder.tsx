"use client";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
export function PartyBuilder() {
 return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <a href={`#product-${category.id}`} key={category.id} className="flex min-h-36 items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:border-brand-deep" onClick={() => { requestAnimationFrame(() => document.getElementById(`product-${category.id}`)?.focus({ preventScroll: true })); }}><div><h3 className="font-display text-2xl">{category.id === "toppers" ? "Topper" : category.id === "kits" ? "Kit para Festa" : category.name}</h3><p className="mt-2 text-sm leading-6 text-muted">{category.description}</p></div><ArrowRight size={18} className="shrink-0 text-brand-deep"/></a>)}</div>;
}
