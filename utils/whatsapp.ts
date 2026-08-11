import { siteConfig } from "@/data/site";
import type { Budget, CustomizationValue, Price } from "@/types";

const deliveryLabels = { pickup: "Retirada", delivery: "Entrega", combined: "Combinar" } as const;

export function formatPrice(price: Price): string {
  if (price.type === "quote" || typeof price.value !== "number") return "Sob consulta";
  const amount = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(price.value);
  return price.type === "startingAt" ? `A partir de ${amount}` : amount;
}

function formatDate(value?: string) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return year && month && day ? `${day}/${month}/${year}` : value;
}

function formatValue(value: CustomizationValue) {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "boolean") return value ? "Sim" : "Não";
  return String(value);
}

export function generateWhatsAppMessage(budget: Budget): string {
  const lines = ["Olá! Montei um orçamento pelo site da Criative May ✨", "", "*DADOS DA FESTA*", `Nome: ${budget.clientData.name}`];
  if (budget.clientData.phone) lines.push(`Telefone: ${budget.clientData.phone}`);
  if (budget.clientData.festDate) lines.push(`Data da festa: ${formatDate(budget.clientData.festDate)}`);
  if (budget.clientData.city) lines.push(`Cidade: ${budget.clientData.city}`);
  if (budget.clientData.neighborhood) lines.push(`Bairro: ${budget.clientData.neighborhood}`);
  if (budget.clientData.delivery) lines.push(`Forma de recebimento: ${deliveryLabels[budget.clientData.delivery]}`);

  const brief = budget.partyBrief;
  if (brief.theme || brief.celebrantName || brief.interests.length || brief.colors) {
    lines.push("", "*IDEIA DA FESTA*");
    if (brief.theme) lines.push(`Tema: ${brief.theme}`);
    if (brief.celebrantName) lines.push(`Nome para personalizar: ${brief.celebrantName}`);
    if (brief.age) lines.push(`Idade: ${brief.age}`);
    if (brief.interests.length) lines.push(`Procuro: ${brief.interests.join(", ")}`);
    if (brief.approximateQuantity) lines.push(`Quantidade aproximada: ${brief.approximateQuantity}`);
    if (brief.colors) lines.push(`Cores: ${brief.colors}`);
    if (brief.observations) lines.push(`Detalhes: ${brief.observations}`);
  }

  lines.push("", "*ITENS DO ORÇAMENTO*");
  budget.items.forEach((item) => {
    lines.push("", `${item.quantity}x ${item.productName}`);
    Object.entries(item.customizations).forEach(([key, value]) => {
      if (value === "" || (Array.isArray(value) && !value.length)) return;
      lines.push(`${item.customizationLabels[key] ?? key}: ${formatValue(value)}`);
    });
  });
  if (budget.clientData.observations) lines.push("", "*OBSERVAÇÕES*", budget.clientData.observations);
  lines.push("", "Gostaria de verificar disponibilidade, prazo e valor.");
  return lines.join("\n");
}

export const getWhatsAppURL = (message: string) => `https://wa.me/${siteConfig.whatsappInternational}?text=${encodeURIComponent(message)}`;
export const getDirectWhatsAppMessage = () => "Olá! Vim pelo site da Criative May e gostaria de mais informações.";

