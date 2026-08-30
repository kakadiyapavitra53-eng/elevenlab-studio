import { ProjectItem, ServiceItem, ProcessStep, PricingPlan, FaqItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-01',
    name: 'Cleaning Service Website',
    category: 'Website Development',
    filterTag: 'business',
    url: 'https://kp-cleaning-service-siom.bolt.host',
    description: 'High-converting booking and service catalog platform for commercial and residential cleaning services.',
    features: ['Instant Quote Calculator', 'Service Area Checker', 'Mobile-First Booking Engine', 'SEO Optimized Pages'],
    techStack: ['React', 'Tailwind CSS', 'Booking Form Integration', 'Fast CDN'],
    gradient: 'from-cyan-500/20 via-blue-600/10 to-transparent',
    accentColor: '#06b6d4',
    mockupType: 'browser'
  },
  {
    id: 'project-02',
    name: 'Business Website Demo',
    category: 'Website Development',
    filterTag: 'websites',
    url: 'https://preview--samplewebsitecom.lovable.app/',
    description: 'Corporate business showcase designed for high trust, clear value proposition, and lead generation.',
    features: ['Modern Corporate Layout', 'Lead Capture Funnels', 'Interactive Service Modules', 'Performance Tuned'],
    techStack: ['Modern Framework', 'Responsive UI/UX', 'Glassmorphism Accents', 'Analytics Ready'],
    gradient: 'from-emerald-500/20 via-teal-600/10 to-transparent',
    accentColor: '#10b981',
    mockupType: 'laptop'
  },
  {
    id: 'project-03',
    name: 'Citi Clinic Website',
    category: 'Healthcare Website',
    filterTag: 'healthcare',
    url: 'https://citiclinic-modern.lovable.app',
    description: 'Patient-centric modern healthcare & multispecialty clinic portal with doctor schedules and appointment inquiries.',
    features: ['Doctor Directory', 'Department Showcase', 'Online Consultation Inquiry', 'Emergency Care Info'],
    techStack: ['Healthcare UI/UX', 'Accessible Color Contrast', 'Fast Mobile Speed', 'Appointment CTA'],
    gradient: 'from-blue-500/20 via-indigo-600/10 to-transparent',
    accentColor: '#3b82f6',
    mockupType: 'clinic'
  },
  {
    id: 'project-04',
    name: 'Business Website Demo',
    category: 'Website Development',
    filterTag: 'business',
    url: 'https://90c2f559-d074-41a7-8274-940b10f5012a.app-preview.com/',
    description: 'Dynamic professional services website featuring rich typography, client presentation deck, and service grids.',
    features: ['Sleek Dark/Light Aesthetics', 'Interactive Portfolio Cards', 'Fast Loading Times', 'WhatsApp Integration'],
    techStack: ['Single Page Architecture', 'Micro-Interactions', 'SEO Meta Tags', 'Lead Routing'],
    gradient: 'from-purple-500/20 via-indigo-600/10 to-transparent',
    accentColor: '#8b5cf6',
    mockupType: 'laptop'
  },
  {
    id: 'project-05',
    name: 'Dr. Urvi Skin & Hair Website',
    category: 'Healthcare Website',
    filterTag: 'healthcare',
    url: 'https://dr-urvis-skin-and-ha-pm86.bolt.host',
    description: 'Aesthetic dermatology and trichology clinic showcase with treatment catalogs, before-and-after guidance, and consultation booking.',
    features: ['Treatment Categories', 'Skin & Hair Assessment Guide', 'Direct WhatsApp Doctor Booking', 'Clinic Virtual Tour'],
    techStack: ['Clinical Elegance Theme', 'High-Res Asset Delivery', 'Local SEO Schema', 'Mobile Optimized'],
    gradient: 'from-pink-500/20 via-rose-600/10 to-transparent',
    accentColor: '#ec4899',
    mockupType: 'clinic'
  },
  {
    id: 'project-06',
    name: 'Dental & Skin Clinic Website',
    category: 'Healthcare Website',
    filterTag: 'healthcare',
    url: 'https://dental-and-skin-clin-o2rz.bolt.host',
    description: 'Dual-specialty dental care and skincare practice platform built for patient onboarding and procedure discovery.',
    features: ['Dual Specialty Navigation', 'Procedure Cost Breakdown', 'Interactive FAQ & Maps', 'Mobile Tap-to-Call'],
    techStack: ['Modern Healthcare Design', 'SEO Meta Tags', 'Clean Typography', 'Fast Performance'],
    gradient: 'from-teal-500/20 via-cyan-600/10 to-transparent',
    accentColor: '#14b8a6',
    mockupType: 'clinic'
  },
  {
    id: 'project-07',
    name: 'SmileGlow Website',
    category: 'Dental / Healthcare Website',
    filterTag: 'healthcare',
    url: 'https://smileglow-3daq784.public.builtwithrocket.new',
    description: 'Modern cosmetic dentistry and smile makeover destination featuring interactive smile transformations and smile consultations.',
    features: ['Cosmetic Dental Highlights', 'Smile Quiz / Inquiries', 'Patient Testimonial Framework', 'Google Maps Location'],
    techStack: ['Clean Aesthetic White/Cyan', 'Interactive Accordion', 'Instant Booking CTA', 'Responsive Grid'],
    gradient: 'from-sky-500/20 via-blue-600/10 to-transparent',
    accentColor: '#0ea5e9',
    mockupType: 'clinic'
  },
  {
    id: 'project-08',
    name: 'ElectroWorld Website',
    category: 'Business / E-commerce Website',
    filterTag: 'ecommerce',
    url: 'https://electroworld-electro-1nzt.bolt.host',
    description: 'Electronics showcase and modern consumer gadget storefront with product filters, feature comparisons, and catalog discovery.',
    features: ['Product Catalog Grid', 'Category Filters & Specs', 'Promotional Banner Showcase', 'Direct Order Linkage'],
    techStack: ['E-Commerce UI/UX', 'Product Filtering', 'High Impact Media', 'Cart & Order Ready'],
    gradient: 'from-amber-500/20 via-orange-600/10 to-transparent',
    accentColor: '#f59e0b',
    mockupType: 'store'
  }
];

export const GOOGLE_FORM_URL = 'https://forms.gle/hfxTe4UHnNRtu5aF6';

export const AGENCY_INFO = {
  name: 'ElevenLab Studio',
  tagline: 'Digital • Creative • Technology',
  email: 'elevenlabs.studio2026@gmail.com',
  phone: '+91 9081777443',
  phoneClean: '919081777443',
  phoneFormatted: '+91 90817 77443',
  whatsappUrl: 'https://wa.me/919081777443?text=Hi%20ElevenLab%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  googleFormUrl: 'https://forms.gle/hfxTe4UHnNRtu5aF6',
  specialOfferMessage: 'Hi ElevenLab Studio, I would like to claim the ₹5,000 Website Offer (1 Year Free Domain / 6 Months Free SEO) and discuss my project.'
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'WEBSITE DEVELOPMENT',
    shortDesc: 'Modern websites built around your business.',
    fullDesc: 'We craft high-performance, responsive websites engineered to elevate your brand authority and convert visitors into long-term clients.',
    iconName: 'Globe',
    subServices: [
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Product websites',
      'Responsive websites',
      'Modern UI/UX'
    ],
    deliverables: [
      'Custom Responsive Design',
      'Ultra-Fast Loading Speeds',
      'Mobile-First Layouts',
      'Domain & Hosting Setup',
      'Contact & Lead Forms'
    ],
    accentColor: '#06b6d4',
    orbitAngle: 0
  },
  {
    id: '3d-web-dev',
    title: '3D WEBSITE DEVELOPMENT',
    shortDesc: "Don't Just Build a Website. Build an Experience.",
    fullDesc: 'We create immersive 3D websites that combine design, interaction and technology to give brands a digital experience people remember.',
    iconName: 'Box',
    subServices: [
      'Three.js & WebGL experiences',
      'Interactive 3D product visualizers',
      'Scroll-based 3D storytelling',
      'React Three Fiber architecture',
      'Spatial UI & depth micro-interactions',
      'Mobile-optimized 3D performance'
    ],
    deliverables: [
      'Custom 3D Scene Engineering',
      'WebGL Canvas & Shader Optimization',
      'Smooth Mouse Parallax & Camera Controls',
      'Responsive 3D Fallbacks',
      'Interactive Product Models'
    ],
    accentColor: '#38bdf8',
    orbitAngle: (Math.PI * 2) / 6
  },
  {
    id: 'seo',
    title: 'SEO',
    shortDesc: 'Help your business become easier to discover online.',
    fullDesc: 'Strategic search engine optimization designed to push your business to the top of Google results when customers search for your services.',
    iconName: 'Search',
    subServices: [
      'Basic SEO setup',
      'On-page SEO',
      'Website optimization',
      'Search visibility improvements'
    ],
    deliverables: [
      'Meta Tag Optimization',
      'Google Search Console Integration',
      'Site Speed Enhancement',
      'Local Business Indexing',
      'Keyword Mapping'
    ],
    accentColor: '#10b981',
    orbitAngle: ((Math.PI * 2) / 6) * 2
  },
  {
    id: 'social-design',
    title: 'SOCIAL MEDIA DESIGN',
    shortDesc: 'Visual content designed to make your brand stand out.',
    fullDesc: 'Eye-catching graphic design for Instagram, LinkedIn, and promotional campaigns that captures attention in crowded social feeds.',
    iconName: 'Palette',
    subServices: [
      'Instagram posts',
      'Promotional creatives',
      'Marketing graphics',
      'Brand visuals'
    ],
    deliverables: [
      'High-Resolution Post Graphics',
      'Cohesive Brand Color System',
      'Promotional Banners & Stories',
      'Custom Typographic Artworks',
      'Campaign Asset Kits'
    ],
    accentColor: '#818cf8',
    orbitAngle: ((Math.PI * 2) / 6) * 3
  },
  {
    id: 'video-editing',
    title: 'VIDEO EDITING',
    shortDesc: 'Reels and promotional videos made for modern audiences.',
    fullDesc: 'High-impact short-form video editing and brand films crafted for maximum retention, viral reach, and audience engagement on social media.',
    iconName: 'Film',
    subServices: [
      'Instagram Reels',
      'Short-form videos',
      'Promotional videos',
      'Product videos',
      'Brand videos',
      'Social media videos'
    ],
    deliverables: [
      'Dynamic Sound Design & SFX',
      'Captivating Hooks & Pacing',
      'Animated Subtitles & Callouts',
      'Color Grading & Visual FX',
      'Exported in 4K / 1080p 60fps'
    ],
    accentColor: '#fbbf24',
    orbitAngle: ((Math.PI * 2) / 6) * 4
  },
  {
    id: 'ai-solutions',
    title: 'AI SOLUTIONS',
    shortDesc: 'Modern AI-powered workflows and digital solutions.',
    fullDesc: 'Empowering growing businesses with modern AI integrations, automated content engines, and intelligent digital workflows that save hours daily.',
    iconName: 'Cpu',
    subServices: [
      'AI-assisted content',
      'AI creative workflows',
      'AI-powered digital solutions',
      'Automation concepts'
    ],
    deliverables: [
      'Content Generation Pipelines',
      'Automated Lead Responses',
      'AI Creative Brainstorming Tools',
      'Workflow Modernization',
      'Custom Integration Consulting'
    ],
    accentColor: '#a855f7',
    orbitAngle: ((Math.PI * 2) / 6) * 5
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVER',
    description: 'Understand your business goals, target audience, and specific requirements.',
    highlight: 'Comprehensive consultation & scope alignment'
  },
  {
    step: '02',
    title: 'PLAN',
    description: 'Plan the digital structure, sitemap, wireframes, and creative technology direction.',
    highlight: 'Architecture & UX strategy'
  },
  {
    step: '03',
    title: 'DESIGN',
    description: 'Create the immersive visual identity, typography, layouts, and 3D design components.',
    highlight: 'High-fidelity bespoke visuals'
  },
  {
    step: '04',
    title: 'BUILD',
    description: 'Develop the digital solution using modern high-performance code and responsive engineering.',
    highlight: 'Clean, lightning-fast execution'
  },
  {
    step: '05',
    title: 'REFINE',
    description: 'Rigorous cross-device testing, speed audits, SEO check, and interactive polish.',
    highlight: 'Quality assurance & device optimization'
  },
  {
    step: '06',
    title: 'LAUNCH',
    description: 'Deploy the final live project to the world and provide domain and handoff support.',
    highlight: 'Live deployment & ongoing support'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'STARTER',
    price: '₹5,000',
    priceSub: 'Starting Price',
    badge: 'Special Agency Promo',
    popular: true,
    features: [
      'Responsive modern website',
      'Mobile & tablet optimization',
      'Basic SEO setup & indexing',
      'Contact & CTA integration',
      'Social media links & WhatsApp button',
      'Choice of 1 Year Free Domain OR 6 Months Free SEO*'
    ],
    ctaText: 'Get Started',
    ctaAction: 'starter'
  },
  {
    name: 'GROWTH',
    price: 'Custom Pricing',
    priceSub: 'Tailored for Scaling Businesses',
    features: [
      'Advanced multi-page or custom website',
      'E-commerce & catalog capabilities',
      'Custom sections & interactive UI/UX',
      'Complete on-page SEO optimization',
      'Lead capture & analytics integration',
      'Priority delivery & support'
    ],
    ctaText: 'Get Custom Quote',
    ctaAction: 'growth'
  },
  {
    name: 'CREATIVE',
    price: 'Custom Pricing',
    priceSub: 'Full Creative Media Suite',
    features: [
      'Social media design & post graphics',
      'High-impact Instagram Reels editing',
      'Promotional & brand video edits',
      'Brand identity visuals & creative assets',
      'AI-assisted content & workflows',
      'Dedicated creative partnership'
    ],
    ctaText: 'Discuss My Project',
    ctaAction: 'creative'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'How much does a website cost?',
    answer: 'Website projects start from ₹5,000. Final pricing depends on your specific requirements, number of pages, custom features, and design complexity.'
  },
  {
    question: 'Do you build e-commerce websites?',
    answer: 'Yes. We design and build high-performance e-commerce and product showcase websites with product catalogs, category filters, and smooth customer checkout flows.'
  },
  {
    question: 'Do you provide video editing?',
    answer: 'Yes. We edit reels, promotional videos, product videos, brand videos, and social media content tailored for maximum audience retention.'
  },
  {
    question: 'Do you provide SEO?',
    answer: 'Yes. We provide basic SEO setup, on-page optimization, website speed enhancements, and search visibility improvements to help your business get found on Google.'
  },
  {
    question: 'Can small businesses work with ElevenLab Studio?',
    answer: 'Yes. We specialize in empowering small and growing businesses to establish a strong, professional digital presence without prohibitive upfront costs.'
  },
  {
    question: 'How do I start a project?',
    answer: 'Contact us through WhatsApp (+91 9081777443), phone call, or email (elevenlabs.studio2026@gmail.com). We will discuss your vision and get started immediately.'
  },
  {
    question: 'Is ₹5,000 the final website price?',
    answer: 'No. ₹5,000 is our introductory starting price for essential websites. Final pricing depends on your project specifications, pages, and customized functionality.'
  }
];

