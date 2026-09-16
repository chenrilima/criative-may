import { PortfolioGrid } from "@/components/PortfolioGrid";
import Link from "next/link";
import { ArrowRight, Heart, Instagram, MessageCircle, Palette, Search, Send, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";


import { ProductCard } from "@/components/ProductCard";
import { PartyBuilder } from "@/components/PartyBuilder";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { productImages } from "@/data/images";
import { ownerPresentation } from "@/data/owner";
import { FAQAccordion } from "@/components/FAQAccordion";
import { VisualPlaceholder } from "@/components/VisualPlaceholder";

import { products } from "@/data/products";
import { faqs } from "@/data/faq";
import { siteConfig } from "@/data/site";

export default function HomePage() {

  return <><Header /><main>
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute -left-32 top-20 size-72 rounded-full bg-brand-pink/20 blur-3xl" /><div className="absolute -right-24 top-0 size-80 rounded-full bg-brand-turquoise/20 blur-3xl" />
      <div className="container-shell relative grid min-h-[680px] items-center gap-10 py-12 lg:grid-cols-[.9fr_1.1fr] lg:py-20">
        <div className="max-w-xl"><p className="eyebrow">Feito com carinho, pensado para você</p><h1 className="mt-4 font-display text-5xl leading-[.98] text-ink sm:text-6xl lg:text-7xl">Sua festa,<br /><em className="font-normal text-brand-deep">do seu jeito.</em></h1><p className="mt-6 max-w-lg text-lg leading-8 text-muted">Decorações e personalizados feitos especialmente para transformar seus momentos em lembranças únicas.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/#monte-sua-festa" className="button-primary">Montar meu orçamento <ArrowRight size={18} /></Link><Link href="/#produtos" className="button-secondary">Conhecer os produtos</Link></div><p className="mt-6 flex items-center gap-2 text-sm text-muted"><Sparkles size={16} className="text-brand-deep" /> Atendimento e confirmação pelo WhatsApp</p></div>
        <div className="relative mx-auto w-full max-w-xl"><div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[3rem] border-8 border-white shadow-card"><PhotoCarousel images={[...productImages.hero]} label="Trabalhos da Criative May" priority /></div><div className="absolute -bottom-5 left-0 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-card"><Heart size={24} className="text-brand-deep" /><div><p className="font-display text-lg">Detalhes que encantam</p><p className="text-xs text-muted">Personalizados para celebrar</p></div></div><div className="absolute -right-1 top-12 grid size-20 place-items-center rounded-full bg-brand-pink text-center text-xs font-bold leading-4 text-ink shadow-card">feito<br />à mão</div></div>
      </div>
    </section>

    <section id="monte-sua-festa" className="section-space bg-[#f2eaf1]"><div className="container-shell"><p className="eyebrow">Encontre sua criação</p><h2 className="section-title mt-3">O que você está procurando?</h2><p className="section-copy mb-8">Escolha uma categoria para conhecer as fotos e solicitar seu orçamento.</p><PartyBuilder /></div></section>
    <section id="produtos" className="section-space bg-white"><div className="container-shell"><p className="eyebrow">Feitos para celebrar</p><h2 className="section-title mt-3">Conheça os produtos</h2><p className="section-copy">Fotografias reais, detalhes e possibilidades para sua comemoração.</p><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>
    <section id="portfolio" className="section-space"><div className="container-shell"><p className="eyebrow">Trabalhos realizados</p><h2 className="section-title mt-3">Nosso Portfólio</h2><p className="section-copy mb-8">Detalhes e momentos que já criamos com carinho.</p><PortfolioGrid /></div></section>
    <section id="quem-sou-eu" className="section-space"><div className="container-shell grid items-center gap-9 lg:grid-cols-2"><div className="mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[3rem]"><VisualPlaceholder label="Espaço para foto da responsável" accent="lilac" className="h-full" /></div><div><p className="eyebrow">Quem sou eu</p><h2 className="section-title mt-3">{ownerPresentation.title}</h2><p className="section-copy">{ownerPresentation.introduction}</p><p className="mt-4 leading-7 text-muted">{ownerPresentation.work}</p><p className="mt-4 text-xs text-muted">Apresentação provisória — conteúdo e fotografia a substituir.</p></div></div></section>

    <section id="como-funciona" className="section-space bg-white"><div className="container-shell"><div className="text-center"><p className="eyebrow">Simples e próximo</p><h2 className="section-title mt-3">Como funciona</h2></div><div className="mt-10 grid gap-4 md:grid-cols-4">{[
      [Search, "01", "Escolha", "Veja os trabalhos e encontre inspiração para sua festa."], [Palette, "02", "Personalize", "Conte apenas os detalhes necessários para o produto escolhido."], [Send, "03", "Solicite seu orçamento", "Organizamos tudo e enviamos diretamente para o WhatsApp."], [Heart, "04", "Criamos para você", "A Criative May confirma os detalhes e combina a produção."],
    ].map(([Icon, number, title, text]) => { const StepIcon = Icon as typeof Search; return <article key={String(number)} className="rounded-[1.5rem] border border-line bg-cream p-5"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-full bg-white text-brand-deep"><StepIcon size={20} /></span><span className="font-display text-3xl text-brand-lilac">{String(number)}</span></div><h3 className="mt-5 font-display text-xl text-ink">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-muted">{String(text)}</p></article>; })}</div></div></section>

    <section className="section-space bg-[#eef7f6]"><div className="container-shell max-w-4xl text-center"><p className="eyebrow">Experiências reais</p><h2 className="section-title mt-3">Quem já fez sua festa com a Criative May</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">Os depoimentos serão exibidos aqui depois que avaliações reais forem selecionadas e autorizadas. Nenhuma avaliação fictícia foi publicada.</p><a href={`https://wa.me/${siteConfig.whatsappInternational}`} target="_blank" rel="noreferrer" className="button-secondary mt-7"><MessageCircle size={18} /> Conversar sobre sua festa</a></div></section>

    <section id="faq" className="section-space"><div className="container-shell grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">Dúvidas frequentes</p><h2 className="section-title mt-3">Antes de começar</h2><p className="section-copy">Os detalhes comerciais são confirmados diretamente com a Criative May.</p></div><FAQAccordion items={faqs} /></div></section>

    <section className="section-space bg-white"><div className="container-shell"><div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#efd8e4] via-[#e7deec] to-[#d2edeb] px-6 py-12 text-center sm:px-12"><Instagram className="mx-auto text-brand-deep" size={34} /><h2 className="section-title mt-4">Mais inspirações no Instagram</h2><p className="mx-auto mt-4 max-w-xl text-muted">Acompanhe os trabalhos da Criative May e salve suas ideias favoritas.</p><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="button-primary mt-7">Acompanhar @{siteConfig.instagram} <ArrowRight size={18} /></a></div></div></section>

    <section className="section-space"><div className="container-shell max-w-4xl text-center"><Sparkles className="mx-auto text-brand-deep" /><h2 className="section-title mt-4">Vamos criar algo só seu?</h2><p className="mx-auto section-copy">Escolha suas inspirações, personalize os detalhes e envie tudo organizado para a Criative May.</p><Link href="/#monte-sua-festa" className="button-primary mt-7">Montar meu orçamento <ArrowRight size={18} /></Link></div></section>
  </main><Footer /><FloatingWhatsApp /></>;
}
