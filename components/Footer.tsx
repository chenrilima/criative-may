import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return <footer className="site-footer">
    <div className="container-shell flex items-center justify-between gap-4">
      <p>© {new Date().getFullYear()} Criative May</p>
      <Link href="/#inicio" className="editorial-link">Voltar ao início <ArrowUp size={14} aria-hidden="true" /></Link>
    </div>
  </footer>;
}
