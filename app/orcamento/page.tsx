"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays, MessageCircle, Minus, NotebookPen, Plus, Trash2 } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { useBudget } from "@/hooks/useBudget";
import { siteConfig } from "@/data/site";
import { generateWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";
import type { ClientData, CustomizationValue } from "@/types";
import { useState } from "react";

function readable(value: CustomizationValue) { return Array.isArray(value) ? value.join(", ") : typeof value === "boolean" ? value ? "Sim" : "Não" : String(value); }

export default function BudgetPage() {
  const { budget, hydrated, removeItem, updateItem, updateClientData, clearBudget, getTotalItems } = useBudget();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const change = (field: keyof ClientData, value: string) => { updateClientData({ [field]: value }); setErrors((current) => ({ ...current, [field]: "" })); };
  const send = () => {
    const nextErrors: Record<string, string> = {};



    if (!budget.items.length) nextErrors.items = "Adicione pelo menos um item.";
    setErrors(nextErrors); if (Object.keys(nextErrors).length) return;
    window.open(getWhatsAppURL(generateWhatsAppMessage(budget)), "_blank", "noopener,noreferrer");
  };
  const count = hydrated ? getTotalItems() : 0;
  return <><Header /><main className="min-h-[70vh]"><section className="border-b border-line bg-[#eef7f6]"><div className="container-shell py-12 sm:py-16"><Link href="/produtos" className="inline-flex items-center gap-2 text-sm font-bold text-brand-deep"><ArrowLeft size={17} /> Continuar escolhendo</Link><div className="mt-6 flex items-center gap-4"><span className="grid size-12 place-items-center rounded-full bg-white text-brand-deep"><NotebookPen /></span><div><h1 className="font-display text-4xl text-ink sm:text-5xl">Seu orçamento</h1><p className="mt-1 text-sm text-muted">{count} {count === 1 ? "item selecionado" : "itens selecionados"}</p></div></div></div></section>
    {!hydrated ? <div className="container-shell py-20 text-center text-muted">Carregando seu orçamento…</div> : budget.items.length === 0 ? <section className="container-shell py-20 text-center"><NotebookPen className="mx-auto text-brand-lilac" size={54} /><h2 className="mt-5 font-display text-3xl">Seu orçamento está esperando suas ideias</h2><p className="mx-auto mt-3 max-w-md leading-7 text-muted">Escolha um trabalho, conte como gostaria de personalizá-lo e ele aparecerá aqui.</p>{errors.items && <p className="mt-3 text-sm text-red-700">{errors.items}</p>}<Link href="/produtos" className="button-primary mt-7">Explorar produtos</Link></section> : <section className="container-shell grid gap-8 py-10 lg:grid-cols-[1.15fr_.85fr] lg:py-14">
      <div><h2 className="font-display text-2xl">Itens escolhidos</h2><div className="mt-5 grid gap-4">{budget.items.map((item) => <article key={item.id} className="rounded-[1.5rem] border border-line bg-white p-5 shadow-soft"><div className="flex justify-between gap-4"><div><p className="eyebrow">Personalizado</p><h3 className="mt-1 font-display text-xl">{item.productName}</h3></div><button onClick={() => removeItem(item.id)} className="grid size-11 shrink-0 place-items-center rounded-full text-red-700 hover:bg-red-50" aria-label={`Remover ${item.productName}`}><Trash2 size={18} /></button></div><dl className="mt-4 grid gap-2 rounded-xl bg-cream p-4 text-sm">{Object.entries(item.customizations).filter(([, value]) => value !== "" && (!Array.isArray(value) || value.length)).map(([key, value]) => <div key={key} className="grid grid-cols-[minmax(100px,.8fr)_1.2fr] gap-3"><dt className="text-muted">{item.customizationLabels[key] ?? key}</dt><dd className="font-medium text-ink">{readable(value)}</dd></div>)}</dl><div className="mt-4 flex items-center justify-between"><span className="text-sm font-semibold">Quantidade</span><div className="flex items-center rounded-full border border-line"><button onClick={() => updateItem(item.id, { quantity: Math.max(1, item.quantity - 1) })} className="grid size-10 place-items-center" aria-label="Diminuir quantidade"><Minus size={16} /></button><span className="min-w-8 text-center font-bold">{item.quantity}</span><button onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })} className="grid size-10 place-items-center" aria-label="Aumentar quantidade"><Plus size={16} /></button></div></div></article>)}</div><Link href="/produtos" className="button-secondary mt-5 w-full">Adicionar mais produtos</Link></div>
      <aside><div className="rounded-[1.7rem] border border-line bg-white p-5 shadow-card sm:p-7 lg:sticky lg:top-24"><h2 className="font-display text-2xl">Seus Dados</h2><p className="mt-2 text-sm leading-6 text-muted">Pedimos só o necessário para iniciar a conversa.</p><div className="mt-6 grid gap-4"><Field id="client-name" label="Seu nome (opcional)" value={budget.clientData.name} error={errors.name} onChange={(value) => change("name", value)} placeholder="Como podemos chamar você?" /><Field id="client-phone" label="Telefone (opcional)" type="tel" value={budget.clientData.phone ?? ""} onChange={(value) => change("phone", value)} placeholder="(11) 99999-9999" /><div><label className="field-label" htmlFor="delivery">Forma de recebimento</label><select id="delivery" className="field-input" value={budget.clientData.delivery ?? ""} onChange={(e) => change("delivery", e.target.value)}><option value="">Ainda não sei</option><option value="pickup">Retirada</option><option value="delivery">Entrega</option><option value="combined">Combinar</option></select></div><div><label className="field-label" htmlFor="notes">Observações gerais</label><textarea id="notes" rows={3} className="field-input resize-y" value={budget.clientData.observations ?? ""} onChange={(e) => change("observations", e.target.value)} placeholder="Outros detalhes importantes" /></div></div><button onClick={send} className="button-primary mt-6 w-full"><MessageCircle size={19} /> Solicitar pelo WhatsApp</button><p className="mt-4 text-center text-xs leading-5 text-muted">{siteConfig.businessNotice}</p><button onClick={() => { if (window.confirm("Deseja limpar todo o orçamento?")) clearBudget(); }} className="mt-4 min-h-11 w-full text-sm font-semibold text-muted hover:text-red-700">Limpar orçamento</button></div></aside>
    </section>}</main><Footer /><FloatingWhatsApp /></>;
}

function Field({ id, label, value, onChange, type = "text", placeholder, error }: { id: string; label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string; error?: string }) { return <div><label htmlFor={id} className="field-label">{label}</label><div className="relative">{type === "date" && <CalendarDays className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={17} />}<input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={`field-input ${type === "date" ? "pl-11" : ""} ${error ? "border-red-600" : ""}`} aria-invalid={Boolean(error)} /></div>{error && <p className="mt-1 text-sm text-red-700" role="alert">{error}</p>}</div>; }
