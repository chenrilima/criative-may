export type PriceType = "fixed" | "startingAt" | "quote";

export interface Price { type: PriceType; value?: number }
export type CustomizationValue = string | number | boolean | string[];
export type CustomizationFieldType = "text" | "number" | "date" | "textarea" | "select" | "color" | "quantity" | "checkbox" | "tel" | "time";

export interface CustomizationField {
  id: string;
  label: string;
  type: CustomizationFieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  after?: string;
  when?: { field: string; value: string };
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  shortDescription: string;
  description: string;
  images: string[];
  price: Price;
  featured: boolean;
  productionDays?: number;
  customizationFields: CustomizationField[];
  tags: string[];
  accent: "pink" | "lilac" | "blue" | "turquoise";
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image?: string;
  accent: Product["accent"];
}

export interface BudgetItem {
  id: string;
  productId: string;
  productName: string;
  categoryId: string;
  quantity: number;
  customizations: Record<string, CustomizationValue>;
  customizationLabels: Record<string, string>;
  price: Price;
}

export interface PartyBrief {
  theme: string;
  celebrantName: string;
  age: string;
  festDate: string;
  interests: string[];
  approximateQuantity: string;
  colors: string;
  observations: string;
}

export interface ClientData {
  name: string;
  phone?: string;
  festDate?: string;
  city?: string;
  neighborhood?: string;
  delivery?: "pickup" | "delivery" | "combined";
  observations?: string;
}

export interface Budget { items: BudgetItem[]; clientData: ClientData; partyBrief: PartyBrief }
export interface FAQ { id: string; question: string; answer: string }

