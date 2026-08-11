import { Sparkles } from "lucide-react";
import type { Product } from "@/types";

const accents: Record<Product["accent"], string> = {
  pink: "from-[#f6d8e7] via-[#fff9f4] to-[#d9cae8]",
  lilac: "from-[#e2d7ee] via-[#fff9f4] to-[#c9e6ee]",
  blue: "from-[#d6ebf1] via-[#fff9f4] to-[#dce5f3]",
  turquoise: "from-[#c9e8e5] via-[#fff9f4] to-[#eedbea]",
};

export function VisualPlaceholder({ label, accent = "pink", className = "" }: { label: string; accent?: Product["accent"]; className?: string }) {
  return (
    <div className={`relative isolate flex min-h-52 items-end overflow-hidden bg-gradient-to-br ${accents[accent]} ${className}`} role="img" aria-label={`${label}. Fotografia original será adicionada.`}>
      <div className="absolute -right-8 -top-10 size-40 rounded-full border-[24px] border-white/35" />
      <div className="absolute bottom-12 left-7 size-20 rotate-12 rounded-[2rem] bg-white/45 shadow-sm" />
      <div className="relative m-4 max-w-[85%] rounded-2xl bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm">
        <Sparkles className="mb-1 text-brand-pink" size={18} aria-hidden="true" />
        <p className="text-sm font-semibold text-ink">{label}</p>
        <p className="text-xs text-muted">Foto original em breve</p>
      </div>
    </div>
  );
}

