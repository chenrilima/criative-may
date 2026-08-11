"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQ } from "@/types";

export function FAQAccordion({ items }: { items: FAQ[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);
  return <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white">{items.map((item) => { const open = active === item.id; return <div key={item.id} className="border-b border-line last:border-0"><button type="button" onClick={() => setActive(open ? null : item.id)} aria-expanded={open} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-semibold text-ink hover:bg-cream"><span>{item.question}</span><ChevronDown className={`shrink-0 transition ${open ? "rotate-180" : ""}`} size={20} /></button>{open && <div className="px-5 pb-5 text-sm leading-6 text-muted">{item.answer}</div>}</div>; })}</div>;
}

