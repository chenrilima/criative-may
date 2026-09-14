"use client";
import { useRef } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/types";
import { CustomizationForm } from "./CustomizationForm";
import { generateProductWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";
export function ProductQuote({ product }: { product: Product }) {
 const dialog = useRef<HTMLDialogElement>(null), trigger = useRef<HTMLButtonElement>(null);
 const close = () => { dialog.current?.close(); };
 return <><button ref={trigger} type="button" className="button-primary mt-5 w-full" onClick={() => { dialog.current?.showModal(); document.body.style.overflow = "hidden"; dialog.current?.querySelector<HTMLInputElement>("input,select,textarea")?.focus(); }}>Quero este</button><dialog ref={dialog} className="quote-dialog" aria-labelledby={`quote-${product.id}`} onClose={() => { document.body.style.overflow = ""; trigger.current?.focus(); }} onClick={(e) => { if (e.target === e.currentTarget) close(); }}><div className="flex items-start justify-between gap-3"><div><p className="eyebrow">{product.categoryId === "toppers" ? "Seus Dados" : "Seu orçamento"}</p><h2 id={`quote-${product.id}`} className="mt-2 font-display text-2xl">{product.name}</h2></div><button type="button" className="gallery-control shrink-0" aria-label="Fechar orçamento" onClick={close}><X size={20}/></button></div><p className="mb-5 mt-3 text-sm leading-6 text-muted">Conte os detalhes para iniciar seu atendimento.</p><CustomizationForm fields={product.customizationFields} submitLabel="Solicitar pelo WhatsApp" onSubmit={(values) => window.open(getWhatsAppURL(generateProductWhatsAppMessage(product, values)), "_blank", "noopener,noreferrer")}/><Link href={`/produtos/${product.slug}`} className="mt-4 block py-3 text-center text-sm font-semibold text-brand-deep">Ver informações e adicionar ao orçamento salvo</Link></dialog></>;
}
