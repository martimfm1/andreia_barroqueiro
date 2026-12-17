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
  visible: boolean;
  variant: "hair" | "beauty";
  catalogConfirmed: boolean;
  items: ServiceItem[];
};

export type TeamMember = {
  name: string;
  role: string;
  description: string;
  instagram: string;
  instagramUrl: string;
  visible: boolean;
  photoSrc: string | null;
  photoAlt: string;
  visualLabel: string;
};

export type GalleryItem = {
  id: string;
  number: string;
  category: string;
  title: string;
  caption: string;
  imageSrc: string | null;
  alt: string;
  visible: boolean;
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
  homepage: {
    hero: {
      location: "Caldas de São Jorge · Santa Maria da Feira",
      titleStart: "A beleza tem a",
      titleEmphasis: "tua assinatura.",
      note: "Um momento de cuidado, pensado para ti.",
      artTop: "BELEZA · CUIDADO · DETALHE",
      artPhrase: "O teu momento começa aqui.",
      artBottom: "CALDAS DE SÃO JORGE",
      artCaption: "Uma pausa para ti",
    },
    introduction: {
      eyebrow: "Bem-vinda",
      title: "Um espaço dedicado a ti.",
      description:
        "Um espaço onde o cuidado pessoal, a atenção ao detalhe e a beleza se encontram. Um convite para abrandar, cuidar de ti e encontrar o momento certo para uma pausa.",
      link: "Conhece a equipa",
    },
    services: {
      eyebrow: "O que fazemos",
      title: "Cuidado em cada detalhe.",
      description: "Duas áreas de especialidade, um mesmo cuidado com cada pessoa.",
      note: "A lista detalhada de serviços encontra-se em validação. Fala connosco para confirmar o catálogo atualizado.",
    },
    team: {
      eyebrow: "Quem cuida de ti",
      title: "Duas profissionais. O mesmo cuidado.",
      description: "Conhece as pessoas por detrás das especialidades do espaço.",
    },
    gallery: {
      eyebrow: "Um olhar mais próximo",
      title: "Cada detalhe conta uma história.",
      description: "Uma seleção visual do trabalho e do espaço será apresentada aqui.",
      note: "As imagens serão substituídas por fotografias reais e autorizadas das profissionais e do estabelecimento.",
    },
    experience: {
      eyebrow: "A experiência",
      titleStart: "Porque",
      titleEmphasis: "cada detalhe",
      titleEnd: "importa.",
      description:
        "Acreditamos que cuidar de ti começa muito antes do resultado final. Está na atenção, na conversa e no tempo dedicado a cada momento.",
      link: "Fala connosco",
    },
    contact: {
      eyebrow: "Estamos por aqui",
      title: "Reserva um momento para ti.",
      description:
        "Entra em contacto connosco e consulta a disponibilidade para a tua próxima visita.",
      locationTitle: "Visita-nos.",
      phoneTitle: "Estamos à distância de uma chamada.",
      socialsTitle: "Acompanha o nosso trabalho.",
    },
    closing: {
      eyebrow: "O teu próximo momento",
      titleStart: "Um momento para ti.",
      titleEmphasis: "Quando estiveres pronta.",
      description:
        "Estamos disponíveis para esclarecer dúvidas e ajudar-te a encontrar a melhor disponibilidade.",
    },
  },
  team: [
    {
      name: "Andreia Barroqueiro",
      role: "Cabeleireiro",
      description: "Profissional responsável pelo salão e pela componente de cabeleireiro.",
      instagram: "@abcabeleireiroestetica",
      instagramUrl: "https://www.instagram.com/abcabeleireiroestetica/",
      visible: true,
      photoSrc: null,
      photoAlt: "Fotografia de Andreia Barroqueiro",
      visualLabel: "CABELO",
    },
    {
      name: "Denise Oliveira",
      role: "Nails & Lashes",
      description: "Profissional parceira associada às áreas de unhas e pestanas.",
      instagram: "@deniseolinailslashes",
      instagramUrl: "https://www.instagram.com/deniseolinailslashes/",
      visible: true,
      photoSrc: null,
      photoAlt: "Fotografia de Denise Oliveira",
      visualLabel: "NAILS & LASHES",
    },
  ] satisfies TeamMember[],
  serviceGroups: [
    {
      id: "cabeleireiro",
      number: "01",
      title: "Cabeleireiro",
      professional: "Andreia Barroqueiro",
      instagramUrl: "https://www.instagram.com/abcabeleireiroestetica/",
      description: "Corte feminino, coloração, brushing, secagem, tranças e penteados, acompanhados por Andreia Barroqueiro.",
      visible: true,
      variant: "hair",
      catalogConfirmed: true,
      items: [
        { name: "Corte feminino", confirmed: true },
        { name: "Coloração", confirmed: true },
        { name: "Brushing e secagem", confirmed: true },
        { name: "Tranças e penteados", confirmed: true },
      ],
    },
    {
      id: "nails-lashes",
      number: "02",
      title: "Nails & Lashes",
      professional: "Denise Oliveira",
      instagramUrl: "https://www.instagram.com/deniseolinailslashes/",
      description: "Cuidados de unhas e pestanas acompanhados por Denise Oliveira.",
      visible: true,
      variant: "beauty",
      catalogConfirmed: true,
      items: [
        { name: "Serviços de unhas", confirmed: true },
        { name: "Serviços de pestanas", confirmed: true },
      ],
    },
  ] satisfies ServiceGroup[],
  gallery: [
    {
      id: "cabeleireiro-01",
      number: "01",
      category: "Cabeleireiro",
      title: "Cabeleireiro",
      caption: "Fotografias reais a adicionar",
      imageSrc: null,
      alt: "Trabalhos de cabeleireiro de Andreia Barroqueiro",
      visible: true,
    },
    {
      id: "unhas-01",
      number: "02",
      category: "Unhas",
      title: "Unhas",
      caption: "Fotografias reais a adicionar",
      imageSrc: null,
      alt: "Trabalhos de unhas de Denise Oliveira",
      visible: true,
    },
    {
      id: "pestanas-01",
      number: "03",
      category: "Pestanas",
      title: "Pestanas",
      caption: "Fotografias reais a adicionar",
      imageSrc: null,
      alt: "Trabalhos de pestanas de Denise Oliveira",
      visible: true,
    },
    {
      id: "espaco-01",
      number: "04",
      category: "O espaço",
      title: "O espaço",
      caption: "Fotografias reais a adicionar",
      imageSrc: null,
      alt: "Interior do salão Andreia Barroqueiro",
      visible: true,
    },
  ] satisfies GalleryItem[],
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
