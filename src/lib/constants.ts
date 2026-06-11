export const COMPANY = {
  name: "Coopstar Express",
  slogan: "Agilidade e confiança em cada entrega",
  phone: "(11) 5052-3563",
  phone2: "(11) 5051-4442",
  email: "coopstar_express@hotmail.com",
  address: "Av. Juruce, 898 — Moema — São Paulo — SP",
  workingHours: "24 horas • Segunda a Segunda • Agendamento com hora marcada",
} as const;

export const NAV_ITEMS = [
  { label: "Quem Somos", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Como Funciona", href: "#processo" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contato" },
] as const;

export const SERVICES = [
  {
    title: "Moto Frete",
    description:
      "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade. Inclui serviços bancários, cartórios, despachos e retiradas em aeroportos.",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    features: [
      "Documentos e encomendas",
      "Serviços bancários",
      "Cartórios e despachos",
      "Retiradas em aeroportos",
    ],
  },
  {
    title: "Delivery",
    description:
      "Implante em sua empresa um serviço de delivery com o melhor custo-benefício para grandes volumes de documentos ou encomendas leves.",
    image:
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=600&q=80",
    features: [
      "Farmácias",
      "Pizzarias e restaurantes",
      "Auto peças",
      "Alto volume de entregas",
    ],
  },
  {
    title: "Fora da Capital",
    description:
      "Atendemos também na Grande São Paulo e regiões fora da capital com condições especiais. Consulte nossa tabela de preços.",
    image:
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&q=80",
    features: [
      "Grande São Paulo",
      "Regiões metropolitanas",
      "Preços diferenciados",
      "Agendamento flexível",
    ],
  },
] as const;

export const FAQS = [
  {
    question: "Quais regiões vocês atendem?",
    answer:
      "Atendemos em São Paulo (Capital) e Grande São Paulo, com equipe especializada para garantir o sucesso da sua entrega.",
  },
  {
    question: "Qual o horário de funcionamento?",
    answer:
      "Funcionamos 24 horas por dia, de segunda a segunda-feira. Agendamentos podem ser feitos com hora marcada.",
  },
  {
    question: "Quanto tempo leva uma entrega na capital?",
    answer:
      "O prazo varia conforme a distância, mas nossa equipe está preparada para realizar entregas rápidas com o melhor tempo de resposta do mercado.",
  },
  {
    question: "Vocês atendem pessoas físicas?",
    answer:
      "Sim! Atendemos tanto pessoas jurídicas quanto físicas. Basta solicitar um orçamento ou fazer seu cadastro.",
  },
  {
    question: "Como faço para solicitar um serviço?",
    answer:
      "Você pode entrar em contato pelo formulário do site, telefone ou e-mail. Solicite um orçamento e agende sua coleta.",
  },
  {
    question: "Vocês oferecem serviço de entrega internacional?",
    answer:
      "No momento, atendemos apenas na região de São Paulo e Grande São Paulo. Para outras localidades, consulte-nos para verificar disponibilidade.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Solicitação",
    description:
      "Entre em contato pelo formulário, telefone ou e-mail e informe o tipo de entrega que precisa.",
    icon: "Phone",
  },
  {
    step: 2,
    title: "Coleta",
    description:
      "Agendamos a coleta no local indicado em até 30 minutos, dependendo da região.",
    icon: "Package",
  },
  {
    step: 3,
    title: "Entrega",
    description:
      "Sua encomenda é entregue com rapidez e segurança. Acompanhe o status em tempo real.",
    icon: "MapPin",
  },
] as const;

export const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80",
    title: "Agilidade que sua empresa merece",
    subtitle: "Entregas rápidas em São Paulo e Grande São Paulo",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    title: "Moto Frete com excelência",
    subtitle: "Há mais de 9 anos conectando negócios",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?w=1200&q=80",
    title: "Solução completa em entregas",
    subtitle: "Documentos, encomendas, delivery e mais",
  },
] as const;
