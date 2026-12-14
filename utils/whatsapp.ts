import { siteConfig } from "@/data/site";

export const getWhatsAppURL = (message: string) =>
  `https://wa.me/${siteConfig.whatsappInternational}?text=${encodeURIComponent(message)}`;

export const getDirectWhatsAppMessage = () =>
  "Olá! Vim pelo site da Criative May e gostaria de mais informações.";
