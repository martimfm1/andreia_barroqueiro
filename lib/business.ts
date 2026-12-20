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
  fullName: "Andreia Barroqueiro, Cabeleireiro e Estética",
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
    "Olá! Gostava de fazer uma marcação. Têm disponibilidade? Obrigada!",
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
    logoSrc: "/brand/IMG_2678.png" as string | null,
    logoAlt: "Logótipo oficial de Andreia Barroqueiro, Cabeleireiro e Estética",
  },
  homepage: {
    hero: {
      location: "Caldas de São Jorge · Santa Maria da Feira",
      titleStart: "A beleza tem a",
      titleEmphasis: "tua assinatura.",
      note: "Um momento de cuidado, pensado para ti.",
      artTop: "Beleza, cuidado e detalhe",
      artPhrase: "O teu momento começa aqui.",
      artBottom: "Caldas de São Jorge",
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
      eyebrow: "Encontra o teu serviço",
      title: "Escolhe a área que procuras.",
      description: "Explora os serviços de cabeleireiro e de unhas e pestanas. Em cada área encontras as opções disponíveis e a profissional responsável.",
      note: "Fala connosco para esclarecer dúvidas e consultar disponibilidade.",
    },
    team: {
      eyebrow: "Quem cuida de ti",
      title: "Duas profissionais. O mesmo cuidado.",
      description: "Conhece as pessoas por detrás das especialidades do espaço.",
    },
    gallery: {
      eyebrow: "Um olhar mais próximo",
      title: "Cada detalhe conta uma história.",
      description: "Uma seleção de trabalhos reais de cabeleireiro, unhas e pestanas realizados no espaço.",
      note: "Fotografias reais de trabalhos partilhadas para apresentar as especialidades do salão.",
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
      visualLabel: "Cabelo",
    },
    {
      name: "Denise Oliveira",
      role: "Unhas e pestanas",
      description: "Profissional parceira associada às áreas de unhas e pestanas.",
      instagram: "@deniseolinailslashes",
      instagramUrl: "https://www.instagram.com/deniseolinailslashes/",
      visible: true,
      photoSrc: null,
      photoAlt: "Fotografia de Denise Oliveira",
      visualLabel: "Unhas e pestanas",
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
      title: "Unhas e pestanas",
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
      caption: "Penteado com ondas e acabamento luminoso.",
      imageSrc: "/images/cabelo.jpg",
      alt: "Trabalho de cabeleireiro com cabelo loiro ondulado, visto de trás.",
      visible: true,
    },
    {
      id: "unhas-01",
      number: "02",
      category: "Unhas",
      title: "Unhas",
      caption: "Manicure em tons suaves com apontamentos dourados.",
      imageSrc: "/images/unhas.jpg",
      alt: "Manicure de unhas compridas em tons nude, branco e dourado.",
      visible: true,
    },
    {
      id: "pestanas-01",
      number: "03",
      category: "Pestanas",
      title: "Pestanas",
      caption: "Detalhe de pestanas e sobrancelha.",
      imageSrc: "/images/sobrancelhas.jpg",
      alt: "Detalhe de um olho com pestanas alongadas e sobrancelha definida.",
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
  return "Olá! Gostava de saber mais sobre " + serviceTitle +
    " e saber se têm disponibilidade. Obrigada!";
}
