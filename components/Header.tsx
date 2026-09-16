"use client";

import Link from "next/link";
import { Menu, NotebookPen, X } from "lucide-react";
import { useState } from "react";
import { useBudget } from "@/hooks/useBudget";
import { BrandLogo } from "./BrandLogo";

const links = [
  ["Início", "/"], ["Produtos", "/produtos"], ["Portfólio", "/#portfolio"], ["Quem sou eu", "/#quem-sou-eu"], ["Como funciona", "/#como-funciona"], ["FAQ", "/#faq"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { getTotalItems, hydrated } = useBudget();
  const total = hydrated ? getTotalItems() : 0;
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/95 backdrop-blur-md">
      <div className="container-shell flex h-[72px] items-center justify-between">
        <div className="md:hidden"><BrandLogo compact /></div>
        <div className="hidden md:block"><BrandLogo /></div>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          {links.map(([label, href]) => <Link key={label} href={href} className="nav-link">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/orcamento" className="button-primary !min-h-11 !px-3.5 sm:!px-5" aria-label={`Seu orçamento, ${total} itens`}>
            <NotebookPen size={18} /><span className="hidden sm:inline">Seu orçamento</span>{total > 0 && <span className="grid size-6 place-items-center rounded-full bg-white text-xs text-brand-deep">{total}</span>}
          </Link>
          <button type="button" className="grid size-11 place-items-center rounded-full border border-line bg-white lg:hidden" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav id="menu-mobile" className="border-t border-line bg-cream px-5 py-4 lg:hidden" aria-label="Navegação mobile">{links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-medium text-ink hover:bg-white">{label}</Link>)}</nav>}
    </header>
  );
}

