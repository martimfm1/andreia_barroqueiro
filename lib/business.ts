export type ServiceItem = {
  name: string;
  confirmed: boolean;
};

export type ServiceGroup = {
  id: string;
  number: string;
  title: string;
  professional: string;
  instagramUrl: string;
  description: string;
  catalogConfirmed: boolean;
  items: ServiceItem[];
};

export const business = {
  name: "Andreia Barroqueiro",
  fullName: "Andreia Barroqueiro — Cabeleireiro e Estética",
  category: "Cabeleireiro e Estética",
  tagline: "A beleza tem a tua assinatura.",
  description:
    "Um espaço dedicado à beleza, ao cuidado e à atenção aos detalhes. Descobre os nossos serviços de cabeleireiro e estética em Caldas de São Jorge.",
  introduction:
    "Um espaço onde o cuidado pessoal, a atenção ao detalhe e a beleza se encontram. Um convite para abrandar, cuidar de ti e encontrar o momento certo para uma pausa.",
  phoneDisplay: "915 007 542",
  phoneHref: "tel:+351915007542",
  whatsappNumber: "351915007542",
  whatsappMessage:
    "Olá! Gostaria de saber mais informações e consultar a disponibilidade para uma marcação no Andreia Barroqueiro Cabeleireiro e Estética.",
  address: {
    street: "Rua Domingos Oliveira Santos, 85",
    postalCode: "4505-682",
    locality: "Caldas de São Jorge",
    municipality: "Santa Maria da Feira",
    country: "Portugal",
    countryCode: "PT",
    formatted: "Rua Domingos Oliveira Santos, 85, 4505-682 Caldas de São Jorge, Portugal",
  },
  mapUrl: "https://maps.app.goo.gl/ULhiUsdpHjek7Wpj9",
  socials: {
    instagram: {
      label: "Instagram do salão",
      handle: "@abcabeleireiroestetica",
      url: "https://www.instagram.com/abcabeleireiroestetica/",
    },
    denise: {
      label: "Instagram de Denise Oliveira",
      handle: "@deniseolinailslashes",
      url: "https://www.instagram.com/deniseolinailslashes/",
    },
  },
  brand: {
    // O logótipo original ainda não foi disponibilizado no repositório.
    // Definir o caminho após adicionar o ficheiro oficial a public/brand/.
    logoSrc: null as string | null,
    logoAlt: "Andreia Barroqueiro — Cabeleireiro e Estética",
  },
  team: [
    {
      name: "Andreia Barroqueiro",
      role: "Cabeleireiro",
      description: "Profissional responsável pelo salão e pela componente de cabeleireiro.",
      instagram: "@abcabeleireiroestetica",
      instagramUrl: "https://www.instagram.com/abcabeleireiroestetica/",
    },
    {
      name: "Denise Oliveira",
      role: "Nails & Lashes",
      description: "Profissional parceira associada às áreas de unhas e pestanas.",
      instagram: "@deniseolinailslashes",
      instagramUrl: "https://www.instagram.com/deniseolinailslashes/",
    },
  ],
  serviceGroups: [
    {
      id: "cabeleireiro",
      number: "01",
      title: "Cabeleireiro",
      professional: "Andreia Barroqueiro",
      instagramUrl: "https://www.instagram.com/abcabeleireiroestetica/",
      description: "A área de cabeleireiro do salão, acompanhada por Andreia Barroqueiro.",
      catalogConfirmed: false,
      items: [
        { name: "Corte feminino", confirmed: false },
        { name: "Coloração", confirmed: false },
        { name: "Brushing e secagem", confirmed: false },
        { name: "Tranças e penteados", confirmed: false },
      ],
    },
    {
      id: "nails-lashes",
      number: "02",
      title: "Nails & Lashes",
      professional: "Denise Oliveira",
      instagramUrl: "https://www.instagram.com/deniseolinailslashes/",
      description: "Cuidados de unhas e pestanas acompanhados por Denise Oliveira.",
      catalogConfirmed: false,
      items: [
        { name: "Serviços de unhas", confirmed: false },
        { name: "Serviços de pestanas", confirmed: false },
      ],
    },
  ] satisfies ServiceGroup[],
  openingHours: {
    // Horário recolhido em diretórios externos. Não publicar sem validação.
    confirmed: false,
    schedule: [
      { day: "Segunda-feira", opens: null, closes: null },
      { day: "Terça-feira", opens: "09:30", closes: "18:30" },
      { day: "Quarta-feira", opens: "09:30", closes: "18:30" },
      { day: "Quinta-feira", opens: "09:30", closes: "18:30" },
      { day: "Sexta-feira", opens: "09:30", closes: "18:30" },
      { day: "Sábado", opens: "08:30", closes: "17:30" },
      { day: "Domingo", opens: null, closes: null },
    ],
  },
  generalMessage:
    "Olá! Gostaria de saber mais informações e consultar a disponibilidade para uma marcação no Andreia Barroqueiro Cabeleireiro e Estética.",
};

export function getWhatsAppUrl(message: string = business.generalMessage) {
  return "https://wa.me/" + business.whatsappNumber + "?text=" + encodeURIComponent(message);
}

export function getServiceMessage(serviceTitle: string) {
  return "Olá! Gostaria de obter mais informações sobre " + serviceTitle +
    " no Andreia Barroqueiro Cabeleireiro e Estética e consultar a disponibilidade.";
}
