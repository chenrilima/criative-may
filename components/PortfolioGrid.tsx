"use client";
import { useState } from "react";
import { VisualPlaceholder } from "./VisualPlaceholder";
import type { Product } from "@/types";

const filters = ["Todos", "Topper", "Decoração", "Lembrancinha", "Amigurumi", "Personalizado"];
const items: { label: string; filter: string; accent: Product["accent"] }[] = [
  { label: "Topper personalizado", filter: "Topper", accent: "pink" }, { label: "Cenário temático", filter: "Decoração", accent: "turquoise" }, { label: "Lembrancinha personalizada", filter: "Lembrancinha", accent: "blue" }, { label: "Amigurumi artesanal", filter: "Amigurumi", accent: "lilac" }, { label: "Papelaria personalizada", filter: "Personalizado", accent: "pink" }, { label: "Composição para festa", filter: "Decoração", accent: "turquoise" },
];
export function PortfolioGrid() { const [filter, setFilter] = useState("Todos"); const visible = filter === "Todos" ? items : items.filter((item) => item.filter === filter); return <><div className="scrollbar-none mb-6 flex gap-2 overflow-x-auto pb-2">{filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${filter === item ? "bg-ink text-white" : "border border-line bg-white text-ink"}`}>{item}</button>)}</div><div className="grid auto-rows-[210px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-3 md:gap-5">{visible.map((item, index) => <VisualPlaceholder key={item.label} label={item.label} accent={item.accent} className={`rounded-[1.5rem] ${index === 0 || index === 3 ? "row-span-2" : ""}`} />)}</div></>; }
