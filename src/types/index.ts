export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  features: readonly string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}
