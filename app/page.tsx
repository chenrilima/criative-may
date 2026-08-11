import Link from "next/link";
import { ArrowRight, Heart, Instagram, MessageCircle, Palette, Search, Send, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BrandLogo } from "@/components/BrandLogo";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { PartyBuilder } from "@/components/PartyBuilder";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { FAQAccordion } from "@/components/FAQAccordion";
import { VisualPlaceholder } from "@/components/VisualPlaceholder";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { faqs } from "@/data/faq";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const featured = products.filter((product) => product.featured).slice(0, 4);
  return <><Header /><main>
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute -left-32 top-20 size-72 rounded-full bg-brand-pink/20 blur-3xl" /><div className="absolute -right-24 top-0 size-80 rounded-full bg-brand-turquoise/20 blur-3xl" />
      <div className="container-shell relative grid min-h-[680px] items-center gap-10 py-12 lg:grid-cols-[.9fr_1.1fr] lg:py-20">
        <div className="max-w-xl"><p className="eyebrow">Feito com carinho, pensado para você</p><h1 className="mt-4 font-display text-5xl leading-[.98] text-ink sm:text-6xl lg:text-7xl">Sua festa,<br /><em className="font-normal text-brand-deep">do seu jeito.</em></h1><p className="mt-6 max-w-lg text-lg leading-8 text-muted">Decorações e personalizados feitos especialmente para transformar seus momentos em lembranças únicas.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/#monte-sua-festa" className="button-primary">Montar meu orçamento <ArrowRight size={18} /></Link><Link href="/#trabalhos" className="button-secondary">Ver nossos trabalhos</Link></div><p className="mt-6 flex items-center gap-2 text-sm text-muted"><Sparkles size={16} className="text-brand-deep" /> Atendimento e confirmação pelo WhatsApp</p></div>
        <div className="relative mx-auto w-full max-w-xl"><div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[3rem] border-8 border-white shadow-card"><VisualPlaceholder label="Criações Criative May" accent="turquoise" className="h-full" /></div><div className="absolute -bottom-5 left-0 flex items-center gap-3 rounded-2xl border border-line bg-white p-3 shadow-card"><BrandLogo compact /><div><p className="font-display text-lg">Detalhes que encantam</p><p className="text-xs text-muted">Personalizados para celebrar</p></div></div><div className="absolute -right-1 top-12 grid size-20 place-items-center rounded-full bg-brand-pink text-center text-xs font-bold leading-4 text-ink shadow-card">feito<br />à mão</div></div>
      </div>
    </section>

    <section className="section-space"><div className="container-shell"><div className="max-w-2xl"><p className="eyebrow">Possibilidades</p><h2 className="section-title mt-3">O que podemos criar para sua festa?</h2><p className="section-copy">Escolha uma categoria para conhecer ideias e contar como você imagina cada detalhe.</p></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div></div></section>

    <section className="section-space bg-white"><div className="container-shell"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Para começar a imaginar</p><h2 className="section-title mt-3">Ideias em destaque</h2></div><Link href="/produtos" className="inline-flex items-center gap-2 font-bold text-brand-deep">Ver todo o catálogo <ArrowRight size={18} /></Link></div><div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div></div></section>

    <section id="monte-sua-festa" className="section-space bg-[#f2eaf1]"><div className="container-shell grid gap-9 lg:grid-cols-[.75fr_1.25fr] lg:items-start"><div className="lg:sticky lg:top-28"><p className="eyebrow">Conte sua ideia</p><h2 className="section-title mt-3">Monte sua festa ✨</h2><p className="section-copy">Deixe os primeiros detalhes salvos e encontre os itens que combinam com o que você procura. Você poderá ajustar tudo antes de enviar.</p><div className="mt-6 rounded-2xl bg-white/70 p-4 text-sm leading-6 text-muted"><strong className="text-ink">Sem compromisso:</strong> essa etapa organiza suas inspirações e não confirma um pedido.</div></div><PartyBuilder /></div></section>

    <section id="trabalhos" className="section-space"><div className="container-shell"><div className="max-w-2xl"><p className="eyebrow">Portfólio</p><h2 className="section-title mt-3">Inspire-se com nossos trabalhos</h2><p className="section-copy">As fotografias reais serão publicadas aqui assim que os arquivos originais forem adicionados ao projeto.</p></div><div className="mt-8"><PortfolioGrid /></div></div></section>

    <section id="como-funciona" className="section-space bg-white"><div className="container-shell"><div className="text-center"><p className="eyebrow">Simples e próximo</p><h2 className="section-title mt-3">Como funciona</h2></div><div className="mt-10 grid gap-4 md:grid-cols-4">{[
      [Search, "01", "Escolha", "Veja os trabalhos e encontre inspiração para sua festa."], [Palette, "02", "Personalize", "Informe tema, nome, idade, cores e os detalhes que desejar."], [Send, "03", "Solicite seu orçamento", "Organizamos tudo e enviamos diretamente para o WhatsApp."], [Heart, "04", "Criamos para você", "A Criative May confirma os detalhes e combina a produção."],
    ].map(([Icon, number, title, text]) => { const StepIcon = Icon as typeof Search; return <article key={String(number)} className="rounded-[1.5rem] border border-line bg-cream p-5"><div className="flex items-center justify-between"><span className="grid size-11 place-items-center rounded-full bg-white text-brand-deep"><StepIcon size={20} /></span><span className="font-display text-3xl text-brand-lilac">{String(number)}</span></div><h3 className="mt-5 font-display text-xl text-ink">{String(title)}</h3><p className="mt-2 text-sm leading-6 text-muted">{String(text)}</p></article>; })}</div></div></section>

    <section className="section-space"><div className="container-shell grid items-center gap-9 lg:grid-cols-2"><div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[3rem]"><VisualPlaceholder label="Mayara Silva e o processo Criative May" accent="lilac" className="h-full" /></div><div><p className="eyebrow">Sobre a Criative May</p><h2 className="section-title mt-3">Por trás de cada detalhe existe carinho.</h2><p className="section-copy">A Criative May é conduzida por <strong className="text-ink">Mayara Silva</strong> e cria decorações e personalizados para festas. Cada solicitação começa com uma conversa para entender o tema, as cores e o que tornará aquele momento especial.</p><p className="mt-4 text-sm leading-6 text-muted">Este texto é intencionalmente simples e pode ser ampliado quando Mayara compartilhar mais sobre sua história e seu processo.</p></div></div></section>

    <section className="section-space bg-[#eef7f6]"><div className="container-shell max-w-4xl text-center"><p className="eyebrow">Experiências reais</p><h2 className="section-title mt-3">Quem já fez sua festa com a Criative May</h2><p className="mx-auto mt-5 max-w-2xl leading-7 text-muted">Os depoimentos serão exibidos aqui depois que avaliações reais forem selecionadas e autorizadas. Nenhuma avaliação fictícia foi publicada.</p><a href={`https://wa.me/${siteConfig.whatsappInternational}`} target="_blank" rel="noreferrer" className="button-secondary mt-7"><MessageCircle size={18} /> Conversar sobre sua festa</a></div></section>

    <section id="faq" className="section-space"><div className="container-shell grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">Dúvidas frequentes</p><h2 className="section-title mt-3">Antes de começar</h2><p className="section-copy">Os detalhes comerciais são confirmados diretamente com a Criative May.</p></div><FAQAccordion items={faqs} /></div></section>

    <section className="section-space bg-white"><div className="container-shell"><div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#efd8e4] via-[#e7deec] to-[#d2edeb] px-6 py-12 text-center sm:px-12"><Instagram className="mx-auto text-brand-deep" size={34} /><h2 className="section-title mt-4">Mais inspirações no Instagram</h2><p className="mx-auto mt-4 max-w-xl text-muted">Acompanhe os trabalhos da Criative May e salve suas ideias favoritas.</p><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer" className="button-primary mt-7">Acompanhar @{siteConfig.instagram} <ArrowRight size={18} /></a></div></div></section>

    <section className="section-space"><div className="container-shell max-w-4xl text-center"><Sparkles className="mx-auto text-brand-deep" /><h2 className="section-title mt-4">Vamos criar algo só seu?</h2><p className="mx-auto section-copy">Escolha suas inspirações, personalize os detalhes e envie tudo organizado para a Criative May.</p><Link href="/#monte-sua-festa" className="button-primary mt-7">Montar meu orçamento <ArrowRight size={18} /></Link></div></section>
  </main><Footer /><FloatingWhatsApp /></>;
}
