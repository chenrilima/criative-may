"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useBudget } from "@/hooks/useBudget";
import type { PartyBrief } from "@/types";

const interests = ["Topper", "Lembrancinhas", "Decoração", "Cenário", "Amigurumi", "Outros personalizados"];

export function PartyBuilder() {
  const { budget, updatePartyBrief } = useBudget();
  const [form, setForm] = useState<PartyBrief>(budget.partyBrief);
  const router = useRouter();
  const update = (field: keyof PartyBrief, value: string | string[]) => setForm((current) => ({ ...current, [field]: value }));
  const submit = (event: React.FormEvent) => { event.preventDefault(); updatePartyBrief(form); router.push("/produtos"); };
  return <form onSubmit={submit} className="rounded-[2rem] border border-line bg-white p-5 shadow-card sm:p-8">
    <div className="grid gap-4 sm:grid-cols-2"><div><label className="field-label" htmlFor="party-theme">Tema</label><input id="party-theme" className="field-input" value={form.theme} onChange={(e) => update("theme", e.target.value)} placeholder="Qual é a inspiração?" /></div><div><label className="field-label" htmlFor="party-name">Nome</label><input id="party-name" className="field-input" value={form.celebrantName} onChange={(e) => update("celebrantName", e.target.value)} placeholder="Nome para personalizar" /></div><div><label className="field-label" htmlFor="party-age">Idade</label><input id="party-age" type="number" min="1" className="field-input" value={form.age} onChange={(e) => update("age", e.target.value)} placeholder="Idade" /></div><div><label className="field-label" htmlFor="party-date">Data</label><input id="party-date" type="date" className="field-input" value={form.festDate} onChange={(e) => update("festDate", e.target.value)} /></div></div>
    <fieldset className="mt-5"><legend className="field-label">O que procura?</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{interests.map((interest) => <label key={interest} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-line px-3 text-sm hover:bg-cream"><input type="checkbox" className="accent-brand-deep" checked={form.interests.includes(interest)} onChange={(e) => update("interests", e.target.checked ? [...form.interests, interest] : form.interests.filter((item) => item !== interest))} />{interest}</label>)}</div></fieldset>
    <div className="mt-5 grid gap-4 sm:grid-cols-2"><div><label className="field-label" htmlFor="party-quantity">Quantidade aproximada</label><input id="party-quantity" className="field-input" value={form.approximateQuantity} onChange={(e) => update("approximateQuantity", e.target.value)} placeholder="Se já souber" /></div><div><label className="field-label" htmlFor="party-colors">Cores</label><input id="party-colors" className="field-input" value={form.colors} onChange={(e) => update("colors", e.target.value)} placeholder="Sua paleta preferida" /></div></div>
    <div className="mt-4"><label className="field-label" htmlFor="party-notes">Observações</label><textarea id="party-notes" rows={3} className="field-input resize-y" value={form.observations} onChange={(e) => update("observations", e.target.value)} placeholder="Conte um pouco mais sobre a festa" /></div>
    <button className="button-primary mt-6 w-full sm:w-auto" type="submit">Começar meu orçamento <ArrowRight size={18} /></button>
  </form>;
}

