export interface Project {
  id: string;
  name: string;
  websiteUrl: string;
  designPdfUrl?: string;
  description: string;
  category: 'High-End Design' | 'Figma to Shopify' | 'Custom Apps' | 'Wholesale & Retail' | 'Multi-Domain Setup';
  features: string[];
  tags: string[];
  gradientTheme: string;
}

export interface PremiumThemeDemo {
  id: string;
  name: string;
  liveStoreUrl: string;
  designPdfUrl?: string;
  password?: string;
  tagline: string;
  tags: string[];
  accentColor: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: {
    name: string;
    level: number; // Percentage
    iconName: string;
  }[];
}

export interface ExperienceHighlight {
  id: string;
  bullet: string;
  detail: string;
}
