import type { FAQ } from "@/types";

const confirm = "Como essa informação pode variar conforme o produto e a agenda, confirme os detalhes diretamente com a Criative May pelo WhatsApp.";
export const faqs: FAQ[] = [
  { id: "antecedencia", question: "Com quanto tempo de antecedência devo fazer meu pedido?", answer: `O tempo de produção é de 10 dias para Topper, 15 dias para Lembrancinhas e 20 dias para Amigurumis. Cenários, Personalizados e Kit para Festa têm prazo sob consulta. A disponibilidade e a data final são confirmadas no atendimento. ${confirm}` },
  { id: "temas", question: "Vocês trabalham com qualquer tema?", answer: "Envie o tema ou uma referência para a Criative May avaliar as possibilidades de personalização com você." },
  { id: "cores", question: "É possível escolher as cores?", answer: "Você pode informar sua paleta preferida no formulário. A disponibilidade de tons e materiais será confirmada durante o atendimento." },
  { id: "minimo", question: "Existe quantidade mínima?", answer: `A quantidade mínima, quando houver, varia de acordo com o item. ${confirm}` },
  { id: "entrega", question: "Vocês fazem entrega?", answer: `As opções de retirada, entrega e região atendida precisam ser combinadas para cada solicitação. ${confirm}` },
  { id: "referencia", question: "Posso enviar uma imagem de referência?", answer: "Sim. Descreva sua ideia no site e envie as imagens de referência na conversa que será aberta no WhatsApp." },
  { id: "pagamento", question: "Quais são as formas de pagamento?", answer: `As condições e formas de pagamento serão informadas no atendimento. ${confirm}` },
  { id: "aprovacao", question: "Como funciona a aprovação da arte?", answer: `O processo pode mudar conforme o tipo de peça. A Criative May explicará as etapas aplicáveis antes da confirmação. ${confirm}` },
];

