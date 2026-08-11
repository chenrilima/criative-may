import { MessageCircle } from "lucide-react";
import { getDirectWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";

export function FloatingWhatsApp() {
  return <a href={getWhatsAppURL(getDirectWhatsAppMessage())} target="_blank" rel="noreferrer" className="group fixed bottom-4 right-4 z-40 grid size-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1fa855] sm:bottom-6 sm:right-6" aria-label="Fale com a Criative May pelo WhatsApp"><MessageCircle size={27} /><span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-xs shadow-md group-hover:block sm:block sm:opacity-0 sm:group-hover:opacity-100">Fale com a Criative May</span></a>;
}

