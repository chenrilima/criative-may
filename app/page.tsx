import { ArrowDown, ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { PortfolioImage } from "@/components/PortfolioImage";
import { heroPhotos } from "@/data/portfolio";
import { siteConfig } from "@/data/site";
import { getDirectWhatsAppMessage, getWhatsAppURL } from "@/utils/whatsapp";

export default function HomePage() {
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header />
    <main id="conteudo" tabIndex={-1}>
      <section id="inicio" className="container-shell hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Decoração e personalizados</p>
          <h1 id="hero-title" className="font-display">Criatividade<br /> em cada <em>detalhe.</em></h1>
          <p>Criações feitas à mão para transformar momentos especiais em lembranças.</p>
          <a className="editorial-link hero-link" href="#portfolio">Explorar portfólio <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
        <figure className="hero-photos" aria-label="Trabalhos em destaque">
          {heroPhotos.map((photo, index) => (
            <div className={`hero-photo hero-photo-${index + 1}`} key={photo.id}>
              <PortfolioImage photo={photo} sizes={index === 0 ? "(min-width: 1360px) 480px, (min-width: 960px) 37vw, 63vw" : "(min-width: 1360px) 235px, (min-width: 960px) 18vw, 33vw"} priority={index === 0} />
            </div>
          ))}
        </figure>
      </section>

      <section id="portfolio" className="portfolio-section" aria-labelledby="portfolio-title">
        <span id="produtos" aria-hidden="true" />
        <div className="container-shell">
          <div className="portfolio-heading">
            <h2 id="portfolio-title" className="section-title">Portfólio</h2>
            <p>Festas, peças e pequenos detalhes feitos à mão.</p>
          </div>
          <PortfolioGrid />
        </div>
      </section>

      <section id="quem-sou-eu" className="about-section" aria-labelledby="about-title">
        <div className="container-shell about-inner">
          <div>
            <p className="eyebrow">Por trás da Criative May</p>
            <h2 id="about-title" className="section-title">Olá, eu sou a Mayara!</h2>
          </div>
          <p>Sou a responsável pelas criações da Criative May. Faço decorações e peças personalizadas para celebrações, com carinho em cada detalhe.</p>
        </div>
      </section>

      <section id="contato" className="contact-section" aria-labelledby="contact-title">
        <span id="monte-sua-festa" aria-hidden="true" />
        <span id="como-funciona" aria-hidden="true" />
        <span id="faq" aria-hidden="true" />
        <div className="container-shell contact-inner">
          <div>
            <h2 id="contact-title" className="section-title">Vamos criar algo especial juntos?</h2>
            <p>Tem um tema ou uma inspiração? Me conte o que você está imaginando.</p>
          </div>
          <div className="contact-actions">
            <a className="button-primary" href={getWhatsAppURL(getDirectWhatsAppMessage())} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Conversar no WhatsApp</a>
            <a className="editorial-link" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={16} aria-hidden="true" /> @{siteConfig.instagram} <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
