import { Project, PremiumThemeDemo, SkillCategory, ExperienceHighlight } from '../types';

export const projectsData: Project[] = [
  {
    id: 'oxford-pennant',
    name: 'Oxford Pennant',
    websiteUrl: 'https://oxfordpennant.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1I4Vjn3Sm3UpKipQlYvVHofWrM9jyk4Y4/view?usp=drive_link',
    description: 'Developed a fully customized, high-performance product personalization system without using any third-party Shopify applications. The customizer allows users to personalize sweaters and pennants directly with real-time reactive canvas rendering.',
    category: 'Custom Apps',
    features: [
      'Zero-app dynamic customization client logic',
      'Instant live preview handling and responsive layout rendering',
      'Custom form input processing mapping to Shopify line items',
      'Advanced checkout and cart product preview data injection'
    ],
    tags: ['Vanilla JS', 'Shopify Liquid', 'Custom UI Engine', 'Speed Optimized'],
    gradientTheme: 'from-amber-500/10 to-orange-600/10 border-amber-500/20'
  },
  {
    id: 'brightland',
    name: 'Brightland',
    websiteUrl: 'https://brightland.co/',
    description: 'Led custom frontend design iterations and advanced Shopify Liquid codebase personalization. Reimagined sections to elevate brand expression, conversion-focused UI/UX layouts, and modern e-commerce cart flows.',
    category: 'High-End Design',
    features: [
      'Premium homepages & editorial collections layout refinements',
      'Advanced Shopify customization for bespoke cart properties',
      'Strict visual fidelity mirroring Figma files perfectly',
      'Comprehensive performance & page loading optimization checks'
    ],
    tags: ['Premium UI/UX', 'Liquid Architecture', 'Image Optimization', 'Tailored Sections'],
    gradientTheme: 'from-emerald-500/10 to-teal-600/10 border-emerald-500/20'
  },
  {
    id: 'heti-products',
    name: 'Heti Products',
    websiteUrl: 'https://hetiproducts.com/',
    description: 'Developed and combined robust retail (B2C) and wholesale (B2B) capabilities under a unified, single Shopify store admin without needing complex external SaaS tools.',
    category: 'Wholesale & Retail',
    features: [
      'Domain-wide customer-based smart pricing tables',
      'Conditional collection & product page visibility filters',
      'B2B registration and custom wholesale account invoice flows',
      'B2C retail conversion-focused checkout experience'
    ],
    tags: ['Wholesale Core', 'Conditional Visibility', 'Cart Hooks', 'B2B/B2C Logic'],
    gradientTheme: 'from-blue-500/10 to-violet-600/10 border-blue-500/20'
  },
  {
    id: 'dr-sebi',
    name: "Dr. Sebi's Cell Food",
    websiteUrl: 'http://drsebiscellfood.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1_IeoCMEN2tLvW0gfBDJGS_duIk7tODxe/view?usp=drive_link',
    description: 'Converted precise, content-rich Figma wireframes and layouts into high-performing, flexible templates using the official Shopify Dawn theme, guaranteeing extensive custom blocks.',
    category: 'Figma to Shopify',
    features: [
      'Pixel-perfect SVG and mockup responsive implementation',
      'Dynamic schema section settings and grid alignments',
      'Custom product sliders and flexible testimonial carousels',
      'Mobile drawer custom actions and interactive info nodes'
    ],
    tags: ['Figma to Dev', 'Dawn Theme', 'Section Schema', 'Device-Fluid Design'],
    gradientTheme: 'from-rose-500/10 to-pink-600/10 border-rose-500/20'
  },
  {
    id: 'vital-toothpaste',
    name: 'Vital Toothpaste Tabs',
    websiteUrl: 'https://www.vitaltoothpastetabs.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1TW2_UjhqihsR7c3ui6AtMxR0aJwb2Zxg/view?usp=sharing',
    description: 'Engineered responsive custom layouts and custom storefront features centered on high density checkout optimization, and interactive slide-out cart drawers.',
    category: 'Figma to Shopify',
    features: [
      'Tailored sticky mobile add-to-carts and dynamic pricing tiers',
      'Cross-browser responsive testing & CSS optimization',
      'Custom-developed checkout hooks and slide cart upsells',
      'Figma fidelity matching on all major device aspects'
    ],
    tags: ['Responsive CSS', 'Upsell Triggers', 'High Density UI', 'Checkout Hooks'],
    gradientTheme: 'from-cyan-500/10 to-sky-600/10 border-cyan-500/20'
  },
  {
    id: 'erewhon',
    name: 'Erewhon E-Commerce',
    websiteUrl: 'https://erewhon.com/',
    designPdfUrl: 'https://drive.google.com/file/d/130tG-wUopiYN4Xc87GQL0f1WV0hJC3-J/view?usp=drive_link',
    description: 'Contributed highly technical homepage layout engineering and personalized headless-like experiences for the prestigious organic grocery distributor, including Erewhon Ship systems.',
    category: 'Figma to Shopify',
    features: [
      'High-end retail landing page custom animations',
      'Custom shipping logic and specialized membership widgets',
      'Interactive cart slider drawers with progressive indicators',
      'Integration of dynamic micro-copy and visual triggers'
    ],
    tags: ['Luxury Retail UI', 'Progress Bars', 'Erewhon Ship', 'Interactive Landing'],
    gradientTheme: 'from-emerald-500/10 to-teal-600/10 border-emerald-500/20'
  },
  {
    id: 'multi-domain',
    name: 'Advanced Multi-Domain Setup',
    websiteUrl: 'https://shopnarcannabis.com/',
    description: 'Engineered a highly sophisticated Shopify system enabling a single, centralized Shopify backend to cleanly serve completely distinct user experiences across multiple public domains.',
    category: 'Multi-Domain Setup',
    features: [
      'Distinct domain-based headers, footers, & menu navigation lists',
      'Domain-conditioned homepages and collection structures',
      'IP-based auto-router redirects and regional custom logic',
      'Unified single inventory, checkout, and admin panel flow'
    ],
    tags: ['Narcannabis Store', 'Nar Lifestyle', 'Custom DNS Rules', 'Router Redirects'],
    gradientTheme: 'from-emerald-500/10 to-teal-700/10 border-teal-500/20'
  }
];

export const clientProjectsList = [
  { name: 'Show Tote', url: 'https://showtote.com/', description: 'Layout tweaks, speed improvements, and responsive adjustments.' },
  { name: 'Curves N Combat Boots', url: 'https://www.curvesncombatboots.com/', description: 'Bespoke custom product elements, cart optimization.' },
  { name: 'SkyMD', url: 'https://tryskymd.com/', description: 'Liquid template tuning, modern conversions, and feature enhancements.' },
  { name: 'Halal World Depot', url: 'https://www.halalworlddepot.com/', description: 'Shopify configurations, structural fixes, custom blocks.' },
  { name: 'Salt Sisters', url: 'https://saltsisters.net/', description: 'Design implementation and highly responsive feature integrations.' },
  { name: 'Bella All Natural', url: 'https://www.bellaallnatural.com/', description: 'Storefront styling and theme customization for fluid mobile usage.' }
];

export const premiumThemesData: PremiumThemeDemo[] = [
  {
    id: 'huge-jewelry',
    name: 'Huge Jewelry Theme',
    liveStoreUrl: 'https://huge-jewelry.myshopify.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1lsQTV1CuOTpWq5lJpcFWjz4XfA7cViig/view?usp=sharing',
    password: 'buddha',
    tagline: 'High-end jewelry aesthetic with oversized graphics and sleek slider items.',
    tags: ['Luxury layout', 'Aesthetic filters', 'Interactive navigation'],
    accentColor: 'border-yellow-400 text-yellow-400 bg-yellow-400/5'
  },
  {
    id: 'axeo-theme',
    name: 'Axeo Store Theme',
    liveStoreUrl: 'https://axeo-theme.myshopify.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1QIROoulo5umI5aguCMpNsj7DRBIi4b6N/view?usp=drive_link',
    password: 'buddha',
    tagline: 'Tech-focused dark UI with responsive grids, and advanced custom parameters.',
    tags: ['Tech theme', 'Custom sections', 'High-speed load'],
    accentColor: 'border-cyan-400 text-cyan-400 bg-cyan-400/5'
  },
  {
    id: 'dt-spalab',
    name: 'DT Spa Lab',
    liveStoreUrl: 'https://dt-spalab.myshopify.com/',
    designPdfUrl: 'https://drive.google.com/file/d/133LKakG76INsK-uFSFgatga1xO9E9Dc2/view?usp=link',
    password: 'buddha',
    tagline: 'Bespoke cosmetics design emphasizing cleanliness and micro-promotional boxes.',
    tags: ['Beauty Store', 'Clean Design', 'Promo blocks'],
    accentColor: 'border-emerald-400 text-emerald-400 bg-emerald-400/5'
  },
  {
    id: 'nagai-theme',
    name: 'Nagai Theme Store',
    liveStoreUrl: 'https://nagai-theme.myshopify.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1VAhx-BdnMipE-MJxWCkb-B030RW8PcuX/view?usp=drive_link',
    password: 'buddha',
    tagline: 'Structured Japanese-inspired minimal apparel layout highlighting fabric textures.',
    tags: ['Minimal Apparel', 'Interactive Cart', 'Optimimized CSS'],
    accentColor: 'border-emerald-400 text-emerald-400 bg-emerald-400/5'
  },
  {
    id: 'dezel-perfume',
    name: 'Dezel Perfume Theme',
    liveStoreUrl: 'https://dezel-perfume.myshopify.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1gmlQLHFrvThIr0tT-VeaR34niHyUWivj/view?usp=drive_link',
    password: 'buddha',
    tagline: 'Mysterious, glamorous fragrance portal with customized image-overlay panels.',
    tags: ['Bespoke Overlays', 'Parfum Boutique', 'Smooth Scrolling'],
    accentColor: 'border-rose-400 text-rose-400 bg-rose-400/5'
  },
  {
    id: 'jeryo-store',
    name: 'Jeryo Premium Demo',
    liveStoreUrl: 'https://jeryo-store-demo.myshopify.com/',
    designPdfUrl: 'https://drive.google.com/file/d/1B_kBDdvV5jDRbCeykF5rl9sw8MAqPG_K/view?usp=sharing',
    password: '1',
    tagline: 'Modern retail storefront emphasizing heavy customizable home structure rows.',
    tags: ['Multi-Purpose Rows', 'Instant Pre-loaders', 'Dawn Customized'],
    accentColor: 'border-teal-400 text-teal-400 bg-teal-400/5'
  }
];

export const skillCategoriesData: SkillCategory[] = [
  {
    id: 'shopify-core',
    title: 'Shopify Ecosystem',
    skills: [
      { name: 'Shopify Theme Development', level: 98, iconName: 'Layers' },
      { name: 'Shopify Liquid Customization', level: 99, iconName: 'Flame' },
      { name: 'Custom Shopify Sections & Blocks', level: 97, iconName: 'Grid' },
      { name: 'Dawn Theme Customization', level: 96, iconName: 'Settings' },
      { name: 'Premium Shopify Theme Tuning', level: 95, iconName: 'Cpu' }
    ]
  },
  {
    id: 'custom-architecture',
    title: 'Custom Architecture',
    skills: [
      { name: 'Zero-App Custom Product Personalizers', level: 98, iconName: 'PenTool' },
      { name: 'Wholesale & Retail Multi-logic Store', level: 94, iconName: 'Users' },
      { name: 'Advanced Multi-Domain Store Setup', level: 92, iconName: 'Globe' },
      { name: 'Shopify Speed Optimization', level: 95, iconName: 'Zap' },
      { name: 'Conversion-Focused Store Design', level: 96, iconName: 'TrendingUp' }
    ]
  },
  {
    id: 'frontend-basics',
    title: 'Frontend Engineering',
    skills: [
      { name: 'Figma to Shopify Conversion', level: 97, iconName: 'ExternalLink' },
      { name: 'Responsive Web Design', level: 99, iconName: 'Monitor' },
      { name: 'Custom JavaScript & DOM Engine', level: 96, iconName: 'Code2' },
      { name: 'Tailwind CSS / modern styling', level: 95, iconName: 'Wind' },
      { name: 'Bespoke UI/UX Optimizations', level: 94, iconName: 'Sparkles' }
    ]
  }
];

export const highlightsData: ExperienceHighlight[] = [
  {
    id: 'hl-1',
    bullet: 'No-App Customizer Prowess',
    detail: 'Developed premium, lightweight personalization engines directly embedded in Liquid & JS. Speeds up loading by bypassing expensive 3rd-party SaaS app subscriptions.'
  },
  {
    id: 'hl-2',
    bullet: 'Multi-Domain Store Integrations',
    detail: 'Experienced in launching unified inventories served through unique public domain redirects. Maintains high distinct visual brand identifiers.'
  },
  {
    id: 'hl-3',
    bullet: 'Pixel-Perfect Figma Translations',
    detail: 'Known for rendering high-fidelity mockups of luxury storefronts into highly interactive Shopify Sections with dynamic schema settings.'
  },
  {
    id: 'hl-4',
    bullet: 'Wholesale & retail coexistence',
    detail: 'Architected multiple combined B2B / B2C storefront structures with customer tagging logic, custom tax layouts, and conditional redirects.'
  }
];

export const contactInformation = {
  name: 'Muhammad Farhan',
  title: 'Shopify Developer',
  email1: 'farhants335@gmail.com',
  email2: 'farhan2020shopify@gmail.com',
  phone: '+92 316 8552072',
  portfolioUrl: 'https://farhan-profile.netlify.app/',
  summary: 'Experienced Shopify Developer with hands-on expertise in Shopify theme customization, custom functionality development, Shopify Liquid, responsive design, performance optimization, conversion-focused UI/UX, and advanced store configurations. Skilled in building high-converting Shopify stores from Figma designs, custom-coded functionalities without third-party applications, and multi-domain Shopify setups.'
};
