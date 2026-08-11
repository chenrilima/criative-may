import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/data/site";
import { getDirectWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";

export function Footer() {
  const whatsapp = getWhatsAppURL(getDirectWhatsAppMessage());
  return <footer className="border-t border-line bg-[#f3eee8]">
    <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
      <div><BrandLogo /><p className="mt-4 max-w-sm text-sm leading-6 text-muted">Decorações e personalizados para momentos especiais.</p><p className="mt-2 text-xs text-muted">{siteConfig.serviceRegion}</p></div>
      <div><h2 className="footer-title">Explore</h2><div className="grid gap-2 text-sm"><Link href="/produtos">Produtos</Link><Link href="/#como-funciona">Como funciona</Link><Link href="/#faq">FAQ</Link></div></div>
      <div><h2 className="footer-title">Vamos conversar?</h2><div className="grid gap-3 text-sm"><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2"><Instagram size={17} />@{siteConfig.instagram}</a><a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2"><MessageCircle size={17} />{siteConfig.whatsappDisplay}</a></div></div>
    </div>
    <div className="border-t border-line"><div className="container-shell flex flex-col gap-2 py-5 text-xs text-muted sm:flex-row sm:justify-between"><p>© {new Date().getFullYear()} Criative May.</p><p>Feito com carinho para celebrar histórias.</p></div></div>
  </footer>;
}

