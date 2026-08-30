export interface ProjectItem {
  id: string;
  name: string;
  category: 'Website Development' | 'Healthcare Website' | 'Dental / Healthcare Website' | 'Business / E-commerce Website';
  filterTag: 'business' | 'healthcare' | 'ecommerce' | 'websites';
  url: string;
  description: string;
  features: string[];
  techStack: string[];
  gradient: string;
  accentColor: string;
  mockupType: 'browser' | 'laptop' | 'clinic' | 'store';
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  subServices: string[];
  deliverables: string[];
  accentColor: string;
  orbitAngle: number;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  highlight: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  priceSub: string;
  badge?: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
  ctaAction: 'starter' | 'growth' | 'creative';
}

export interface FaqItem {
  question: string;
  answer: string;
}
