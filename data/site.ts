export const siteConfig = {
  name: "Criative May",
  owner: "Mayara Silva",
  instagram: "criative.may",
  instagramUrl: "https://www.instagram.com/criative.may/",
  whatsappDisplay: "(11) 96069-2955",
  whatsappInternational: "5511960692955",
  serviceRegion: "Região atendida: confirme pelo WhatsApp",
  businessNotice: "Valores, disponibilidade e prazo serão confirmados pela Criative May pelo WhatsApp. O orçamento do site não representa pedido confirmado.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
