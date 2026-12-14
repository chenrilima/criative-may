"use client";

import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { categories, portfolioItems, type PortfolioItem } from "@/data/portfolio";
import { useDialog } from "@/hooks/useDialog";
import { getWhatsAppURL } from "@/utils/whatsapp";
import { PortfolioImage } from "./PortfolioImage";

const batchSize = 12;
type Filter = "Todos" | (typeof categories)[number];

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [limit, setLimit] = useState(batchSize);
  const [index, setIndex] = useState<number | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const firstNewPosition = useRef<number | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const { dialog, open, close, restoreFocus } = useDialog();
  const items = filter === "Todos" ? portfolioItems : portfolioItems.filter((item) => item.category === filter);
  const current = index === null ? null : items[index];
  const move = (step: number) => {
    touch.current = null;
    if (document.activeElement?.hasAttribute("data-portfolio-contact")) {
      closeButton.current?.focus({ preventScroll: true });
    }
    setIndex((value) => value === null ? null : (value + step + items.length) % items.length);
  };

  return <>
    <div role="group" aria-label="Filtrar portfólio" className="portfolio-filters">
      {(["Todos", ...categories] as const).map((label) => (
        <button key={label} type="button" aria-pressed={label === filter} onClick={() => {
          setFilter(label);
          setLimit(batchSize);
        }}>{label}</button>
      ))}
    </div>
    <p className="sr-only" role="status">{Math.min(limit, items.length)} de {items.length} trabalhos em exibição</p>
    <div className="portfolio-masonry">
      {items.slice(0, limit).map((item, position) => (
        <button key={item.id} type="button" className="portfolio-tile"
          aria-haspopup="dialog" aria-label={`${item.type === "photo" ? "Ampliar" : "Reproduzir"}: ${item.alt}`}
          ref={(node) => {
            if (node && position === firstNewPosition.current) {
              node.focus();
              firstNewPosition.current = null;
            }
          }}
          onClick={(event) => {
            setIndex(position);
            open(event.currentTarget);
          }}>
          <PortfolioThumbnail item={item} />
          <span className={`tile-icon ${item.type === "video" ? "tile-play" : ""}`} aria-hidden="true">
            {item.type === "video" ? <Play size={18} /> : <Maximize2 size={16} />}
          </span>
        </button>
      ))}
    </div>
    {items.length > limit && (
      <button type="button" className="button-secondary mx-auto mt-8 flex" onClick={() => {
        firstNewPosition.current = limit;
        setLimit((value) => value + batchSize);
      }}>Ver mais trabalhos</button>
    )}
    <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="portfolio-photo-title"
      onClose={() => {
        setIndex(null);
        touch.current = null;
        restoreFocus();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
      }}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement || !["ArrowRight", "ArrowLeft"].includes(event.key)) return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}>
      <div className="flex items-center justify-between gap-3">
        <h3 id="portfolio-photo-title" className="font-display text-xl">{current?.work ?? current?.category ?? "Imagem do portfólio"}</h3>
        <button ref={closeButton} autoFocus type="button" className="gallery-control" aria-label="Fechar visualização" onClick={close}><X size={20} /></button>
      </div>
      {current && <>
        <div className="lightbox-media" onTouchStart={(event) => {
          if (current.type === "photo" && event.touches.length === 1) {
            touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
          } else {
            touch.current = null;
          }
        }} onTouchCancel={() => { touch.current = null; }} onTouchEnd={(event) => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.x;
          const dy = event.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}>
          {current.type === "photo" ? <LightboxPhoto photo={current} /> : (
            <video key={current.id} src={current.src} poster={current.poster} controls playsInline preload="none" aria-label={current.alt} width={current.width} height={current.height}>
              {current.captions && <track kind="captions" srcLang="pt-BR" label="Português" src={current.captions} />}
              <a href={current.src}>Abrir vídeo</a>
            </video>
          )}
        </div>
        <div className="lightbox-navigation">
          <button type="button" className="gallery-control" aria-label="Item anterior" onClick={() => move(-1)} disabled={items.length < 2}><ChevronLeft /></button>
          <p aria-live="polite" className="text-sm">{current.alt}<span className="mt-1 block text-muted">{(index ?? 0) + 1} / {items.length}</span></p>
          <button type="button" className="gallery-control" aria-label="Próximo item" onClick={() => move(1)} disabled={items.length < 2}><ChevronRight /></button>
        </div>
        {current.work && <a data-portfolio-contact className="editorial-link mx-auto" href={getWhatsAppURL(`Olá, Mayara! Vi o trabalho “${current.work}” no seu portfólio e gostaria de conversar sobre algo parecido.`)} target="_blank" rel="noreferrer">Quero algo parecido</a>}
      </>}
    </dialog>
  </>;
}

/* eslint-disable @next/next/no-img-element */
function PortfolioThumbnail({ item }: { item: PortfolioItem }) {
  return item.type === "photo"
    ? <PortfolioImage photo={item} sizes="(min-width: 1370px) 304px, (min-width: 1100px) 23vw, (min-width: 700px) 30vw, 46vw" />
    : <img src={item.poster} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />;
}

function LightboxPhoto({ photo }: { photo: Extract<PortfolioItem, { type: "photo" }> }) {
  return <img key={photo.id} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />;
}
