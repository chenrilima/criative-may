"use client";

import { useState } from "react";
import type { CustomizationField, CustomizationValue } from "@/types";

export function CustomizationForm({ fields, onSubmit }: { fields: CustomizationField[]; onSubmit: (data: Record<string, CustomizationValue>) => void }) {
  const [values, setValues] = useState<Record<string, CustomizationValue>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const setValue = (id: string, value: CustomizationValue) => { setValues((current) => ({ ...current, [id]: value })); setErrors((current) => ({ ...current, [id]: "" })); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    fields.forEach((field) => { const value = values[field.id]; if (field.required && (value === undefined || value === "" || (Array.isArray(value) && value.length === 0))) nextErrors[field.id] = "Preencha este campo para continuar."; });
    setErrors(nextErrors); if (!Object.keys(nextErrors).length) onSubmit(values);
  };

  return <form onSubmit={submit} className="grid gap-5" noValidate>
    {fields.map((field) => <div key={field.id}>
      <label htmlFor={field.id} className="field-label">{field.label}{field.required && <span className="text-brand-deep"> *</span>}</label>
      {field.type === "textarea" ? <textarea id={field.id} rows={4} placeholder={field.placeholder} value={String(values[field.id] ?? "")} onChange={(e) => setValue(field.id, e.target.value)} className="field-input resize-y" aria-invalid={Boolean(errors[field.id])} />
      : field.type === "select" ? <select id={field.id} value={String(values[field.id] ?? "")} onChange={(e) => setValue(field.id, e.target.value)} className="field-input"><option value="">Selecione</option>{field.options?.map((option) => <option key={option}>{option}</option>)}</select>
      : field.type === "checkbox" ? <div className="grid gap-2 rounded-2xl border border-line bg-cream p-3">{field.options?.map((option) => { const selected = Array.isArray(values[field.id]) ? values[field.id] as string[] : []; return <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-white"><input type="checkbox" checked={selected.includes(option)} onChange={(e) => setValue(field.id, e.target.checked ? [...selected, option] : selected.filter((value) => value !== option))} className="size-4 accent-brand-deep" />{option}</label>; })}</div>
      : <input id={field.id} type={field.type === "quantity" ? "number" : field.type} min={field.type === "number" || field.type === "quantity" ? 1 : undefined} placeholder={field.placeholder} value={String(values[field.id] ?? "")} onChange={(e) => setValue(field.id, e.target.value)} className="field-input" aria-invalid={Boolean(errors[field.id])} />}
      {errors[field.id] && <p className="mt-1 text-sm text-red-700" role="alert">{errors[field.id]}</p>}
    </div>)}
    <button className="button-primary mt-2 w-full" type="submit">Adicionar ao orçamento</button>
  </form>;
}

