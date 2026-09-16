"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { portfolioGroups, portfolioItems } from "@/data/portfolio";
import { useDialog } from "@/hooks/useDialog";

export function PortfolioGrid() {
  const [filter, setFilter] = useState("Todos");
  const [limit, setLimit] = useState(12);
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { dialog, open, close, restoreFocus } = useDialog();
  const visible = filter === "Todos" ? portfolioItems : portfolioItems.filter((item) => item.category === filter);
  const current = index === null ? null : visible[index];
  const move = (step: number) => setIndex((value) => value === null ? null : (value + step + visible.length) % visible.length);
  return <>
    <div role="group" aria-label="Filtrar portfólio" className="mb-6 flex gap-2 overflow-x-auto pb-2">
      {["Todos", ...portfolioGroups.map((group) => group.label)].map((label) => <button key={label} type="button" aria-pressed={filter === label} onClick={() => { setFilter(label); setLimit(12); }} className={`filter-pill ${filter === label ? "filter-pill-active" : ""}`}>{label}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} fotografias em {filter}</p>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
      {visible.slice(0, limit).map((item, photoIndex) => <button key={item.src} type="button" className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-white" aria-label={`Ampliar: ${item.alt}`} onClick={(event) => { setIndex(photoIndex); open(event.currentTarget); }}>
        <Image src={item.src} alt={item.alt} fill sizes="(max-width: 767px) 46vw, (max-width: 1023px) 30vw, 300px" loading="lazy" decoding="async" className="object-cover" />
      </button>)}
    </div>
    {visible.length > limit && <button type="button" className="button-secondary mx-auto mt-6 flex" onClick={() => setLimit((value) => value + 12)}>Ver mais fotografias</button>}
    <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="portfolio-photo-title" onClose={() => { setIndex(null); restoreFocus(); }} onClick={(event) => {
      if (event.target !== event.currentTarget) return;
      const rect = event.currentTarget.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    }} onKeyDown={(event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); }
    }}>
      <div className="mb-3 flex items-center justify-between gap-3"><h3 id="portfolio-photo-title" className="font-display text-xl">{current?.category ?? "Fotografia do portfólio"}</h3><button autoFocus type="button" className="gallery-control shrink-0" aria-label="Fechar fotografia" onClick={close}><X size={20} /></button></div>
      {current && <>
        <div className="relative h-[60dvh] touch-pan-y" onTouchStart={(event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={(event) => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.x;
          const dy = event.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          touch.current = null;
        }}><Image src={current.src} alt={current.alt} fill sizes="(max-width: 1023px) 95vw, 960px" className="object-contain" /></div>
        <div className="mt-3 flex items-center justify-between gap-3"><button type="button" className="gallery-control shrink-0" aria-label="Fotografia anterior" onClick={() => move(-1)}><ChevronLeft /></button><p aria-live="polite" className="text-center text-sm">{current.alt}<span className="mt-1 block text-muted">{(index ?? 0) + 1} / {visible.length}</span></p><button type="button" className="gallery-control shrink-0" aria-label="Próxima fotografia" onClick={() => move(1)}><ChevronRight /></button></div>
      </>}
    </dialog>
  </>;
}
