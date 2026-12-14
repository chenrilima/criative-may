import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { getDirectWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";

export function Header() {
  return <header className="site-header">
    <div className="container-shell header-inner">
      <BrandLogo />
      <nav aria-label="Navegação principal">
        <Link href="/#portfolio">Portfólio</Link>
        <Link href="/#quem-sou-eu">Sobre</Link>
        <Link href="/#contato">Contato</Link>
      </nav>
      <a className="header-contact" href={getWhatsAppURL(getDirectWhatsAppMessage())} target="_blank" rel="noreferrer">
        WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  </header>;
}
