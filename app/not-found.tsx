import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return <><Header /><main className="container-shell grid min-h-[65vh] place-items-center py-16 text-center"><div><span className="mx-auto grid size-20 place-items-center rounded-full bg-[#f2eaf1] text-brand-deep"><Sparkles size={34} /></span><p className="eyebrow mt-6">Erro 404</p><h1 className="mt-3 font-display text-4xl sm:text-5xl">Essa ideia saiu da mesa</h1><p className="mx-auto mt-4 max-w-md leading-7 text-muted">A página que você procurou não existe, mas há muitas inspirações esperando no catálogo.</p><Link href="/" className="button-primary mt-7"><ArrowLeft size={18} /> Voltar ao início</Link></div></main><Footer /></>;
}
