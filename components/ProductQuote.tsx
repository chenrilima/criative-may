"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Product, CustomizationValue } from "@/types";
import { CustomizationForm } from "./CustomizationForm";
import { useDialog } from "@/hooks/useDialog";
import { useBudget } from "@/hooks/useBudget";
import { createBudgetItemId } from "@/utils/id";
import { generateProductWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";

export function ProductQuote({ product }: { product: Product }) {
  const { dialog, open, close, restoreFocus } = useDialog();
  const { budget, hydrated, addItem, updateItem } = useBudget();
  const router = useRouter();
  const trigger = useRef<HTMLButtonElement>(null);
  const editing = useRef<string>();
  const initialized = useRef(false);
  const [initialValues, setInitialValues] = useState<Record<string, CustomizationValue>>({});
  const [formKey, setFormKey] = useState(0);
  useEffect(() => {
    if (!hydrated || initialized.current) return;
    const id = new URLSearchParams(window.location.search).get("editar");
    const item = budget.items.find((entry) => entry.id === id && entry.productId === product.id);
    if (!item) return;
    initialized.current = true;
    editing.current = item.id;
    setInitialValues({ ...item.customizations, quantity: String(item.quantity) });
    setFormKey((key) => key + 1);
    open(trigger.current);
  }, [budget.items, hydrated, product.id, open]);
  const submit = (values: Record<string, CustomizationValue>) => {
    if (window.matchMedia("(min-width: 1024px)").matches && !editing.current) {
      window.open(getWhatsAppURL(generateProductWhatsAppMessage(product, values)), "_blank", "noopener,noreferrer");
      return;
    }
    const { quantity, ...details } = values;
    const item = {
      id: editing.current ?? createBudgetItemId(product.id), productId: product.id,
      productName: product.name, categoryId: product.categoryId,
      quantity: Number(quantity) > 0 ? Number(quantity) : 1, customizations: details,
      customizationLabels: Object.fromEntries(product.customizationFields.map((field) => [field.id, field.label])), price: product.price,
    };
    if (editing.current) updateItem(item.id, item); else addItem(item);
    editing.current = item.id;
    close();
    router.push("/orcamento");
  };
  return <>
    <button ref={trigger} type="button" className="button-primary mt-5 w-full" onClick={(event) => open(event.currentTarget)}>Quero este</button>
    <dialog ref={dialog} className="quote-dialog" aria-labelledby={`quote-${product.id}`} onClose={restoreFocus} onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    }}>
      <button type="button" autoFocus className="mb-5 flex min-h-11 items-center gap-2 font-semibold lg:hidden" onClick={close}><ArrowLeft size={20} /> Voltar</button>
      <div className="flex items-start justify-between gap-3"><div><p className="eyebrow">{product.categoryId === "toppers" ? "Seus Dados" : "Seu orçamento"}</p><h2 id={`quote-${product.id}`} className="mt-2 font-display text-2xl">{product.name}</h2></div><button type="button" className="gallery-control shrink-0" aria-label="Fechar orçamento" onClick={close}><X size={20} /></button></div>
      <p className="mb-5 mt-3 text-sm leading-6 text-muted">Conte os detalhes para iniciar seu atendimento.</p>
      {product.productionDays && <p className="mb-5 text-sm text-muted">Tempo de produção: {product.productionDays} dias</p>}
      <CustomizationForm key={formKey} initialValues={initialValues} fields={product.customizationFields} submitLabel={editing.current ? "Salvar e ver resumo" : <><span className="lg:hidden">Continuar →</span><span className="hidden lg:inline">Solicitar pelo WhatsApp</span></>} onSubmit={submit} />
      <Link href={`/produtos/${product.slug}`} className="mt-4 hidden py-3 text-center text-sm font-semibold text-brand-deep lg:block" onClick={close}>Ver informações e adicionar ao orçamento salvo</Link>
    </dialog>
  </>;
}
