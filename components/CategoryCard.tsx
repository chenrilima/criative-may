import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types";
import { VisualPlaceholder } from "./VisualPlaceholder";

export function CategoryCard({ category }: { category: Category }) {
  return <Link href={`/produtos?categoria=${category.slug}`} className="group overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-card"><VisualPlaceholder label={category.name} accent={category.accent} className="min-h-44" /><div className="p-5"><h3 className="font-display text-xl text-ink">{category.name}</h3><p className="mt-2 text-sm leading-6 text-muted">{category.description}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-deep">Ver inspirações <ArrowRight size={15} /></span></div></Link>;
}
