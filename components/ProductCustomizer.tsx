"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { Product, CustomizationValue } from "@/types";
import { useBudget } from "@/hooks/useBudget";
import { createBudgetItemId } from "@/utils/id";
import { CustomizationForm } from "./CustomizationForm";

export function ProductCustomizer({ product }: { product: Product }) {
  const { addItem } = useBudget(); const [added, setAdded] = useState(false);
  const submit = (customizations: Record<string, CustomizationValue>) => { const quantityValue = Number(customizations.quantity); const { quantity: _quantity, ...details } = customizations; addItem({ id: createBudgetItemId(product.id), productId: product.id, productName: product.name, categoryId: product.categoryId, quantity: Number.isFinite(quantityValue) && quantityValue > 0 ? quantityValue : 1, customizations: details, customizationLabels: Object.fromEntries(product.customizationFields.map((field) => [field.id, field.label])), price: product.price }); setAdded(true); };
  if (added) return <div className="rounded-[1.5rem] border border-brand-turquoise bg-[#effaf8] p-6"><CheckCircle2 className="text-[#288679]" size={32} /><h2 className="mt-3 font-display text-2xl">Adicionado ao seu orçamento</h2><p className="mt-2 text-sm leading-6 text-muted">Você pode continuar escolhendo ou conferir o resumo antes de enviar.</p><div className="mt-5 grid gap-2 sm:grid-cols-2"><Link href="/produtos" className="button-secondary">Continuar vendo</Link><Link href="/orcamento" className="button-primary">Ver meu orçamento</Link></div></div>;
  return <CustomizationForm fields={product.customizationFields} onSubmit={submit} />;
}
