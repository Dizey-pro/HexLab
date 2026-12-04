import developerWrappedImg from '../assets/images/developer_wrapped.png';
import studioLaptopImg from '../assets/images/footer_studio_laptop_1796346623290.jpg';

export type ProjectCategory =
  | 'All'
  | 'E-Commerce'
  | 'Fintech'
  | 'Hospitality'
  | 'EdTech';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  client: string;
  role: string;
  image?: string;
  imageClassName?: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  liveUrl: string;
  metrics: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: 'search' | 'lightbulb' | 'pen' | 'code' | 'send';
}

export const PROFILE = {
  brandName: 'HexLab',
  greeting: "Hello, I'm",
  firstName: 'CHICCO',
  lastName: 'MAPIKA',
  heroEyebrow: 'PORTFOLIO',
  role: 'Web Designer & Front-End Developer',
  tagline: 'Turning ideas into powerful digital experiences.',
  bio: 'I design and build modern, user-focused web experiences that turn ideas into impactful digital solutions.',
  availability: 'Available Worldwide',
  portraitUrl: developerWrappedImg,
  portraitAlt:
    'Chicco Mapika seated in studio with dramatic crimson lighting',
  studioPreviewUrl: studioLaptopImg,
  studioPreviewAlt:
    'Matte black studio laptop displaying a dark crimson creative portfolio interface',
  email: 'chiccomapika@gmail.com',
  whatsapp: '+263785523931',
  whatsappUrl: 'https://wa.me/263785523931',
  phone: '+263775900270',
  phoneUrl: 'tel:+263775900270',
  location: 'Zimbabwe · Available Worldwide',
};

export const METRICS = [
  {value: '3+', label: 'Years Experience'},
  {value: '40+', label: 'Projects Completed'},
  {value: '20+', label: 'Happy Clients'},
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'street-stride-v2',
    index: '01',
    title: 'Street Stride V2',
    subtitle: 'Streetwear E-Commerce',
    category: 'E-Commerce',
    year: '2026',
    client: 'Street Stride',
    role: 'Web Designer & Front-End Developer',
    image: `${import.meta.env.BASE_URL}assets/aistudio/Screenshot_20261204_031731_com_openai_chatgpt_MainActivity_f6061c4c.jpg`,
    imageClassName: 'object-cover object-center scale-[1.18]',
    imageAlt:
      'Street Stride V2 urban streetwear e-commerce storefront featuring bold display typography and amber-lit hoodie hero',
    summary:
      'An urban streetwear flagship storefront designed around high-energy editorial typography, drop announcements, and instant lookbook discovery.',
    challenge:
      'Capture raw street culture energy while keeping drop signups, lookbook exploration, and mobile shopping intuitive and fast.',
    solution:
      'Built a high-contrast dark canvas with ember-orange highlights, asymmetric hero framing, and clean drop-capture flows.',
    deliverables: ['UI Direction', 'Responsive Storefront', 'Interactive Lookbook'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    liveUrl: 'https://dizey-pro.github.io/Street-Stride-V2/',
    metrics: 'Live production streetwear storefront',
  },
  {
    id: 'liquiditynet-africa',
    index: '02',
    title: 'LiquidityNet Africa',
    subtitle: 'Cross-Border Payments Platform',
    category: 'Fintech',
    year: '2026',
    client: 'LiquidityNet Africa',
    role: 'Product Designer & Front-End Engineer',
    image: `${import.meta.env.BASE_URL}assets/aistudio/1796347595292_055639b7.jpg`,
    imageClassName: 'object-cover object-center',
    imageAlt:
      'LiquidityNet Africa global cross-border payments network dashboard with live corridor map and multi-currency analytics',
    summary:
      'A multi-currency liquidity and cross-border payments console connecting African financial corridors with global settlement rails.',
    challenge:
      'Present complex FX corridors, live settlement volume, and multi-currency balances in a single scannable enterprise overview.',
    solution:
      'Designed an executive dark-mode telemetry grid anchored by a live corridor map, tabular settlement metrics, and a real-time transfer stream.',
    deliverables: ['Dashboard Architecture', 'Data Visualization UI', 'Multi-Currency Flows'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://liquiditynetafrica.vercel.app',
    metrics: 'Multi-corridor FX & live transfer monitoring interface',
  },
  {
    id: 'villa',
    index: '03',
    title: 'Villa',
    subtitle: 'Luxury Dining & Hospitality',
    category: 'Hospitality',
    year: '2026',
    client: 'Villa Hospitality',
    role: 'Creative Direction & Web Build',
    image: `${import.meta.env.BASE_URL}assets/aistudio/1796347345266_1c245345.jpg`,
    imageClassName: 'object-cover object-center scale-[1.12]',
    imageAlt:
      'Villa luxury dining and hospitality web experience with warm gold accents and dark editorial photography',
    summary:
      'An atmospheric luxury dining and private hospitality website pairing refined serif typography with warm brass accents on deep charcoal.',
    challenge:
      'Convey the intimacy of fine culinary craftsmanship and private villa dining while making reservations effortless.',
    solution:
      'Paired full-bleed low-key culinary photography with classic editorial serif headlines, clear reservation calls-to-action, and curated highlights.',
    deliverables: ['Visual Identity Web', 'Reservation Flow', 'Editorial Layout'],
    stack: ['HTML5', 'CSS3', 'Responsive UI', 'Editorial Design'],
    liveUrl: 'https://scorpio-darkweb.github.io/villa/',
    metrics: 'Deployed live hospitality showcase',
  },
  {
    id: 'gradeflow',
    index: '04',
    title: 'GradeFlow',
    subtitle: 'School Intelligence Platform',
    category: 'EdTech',
    year: '2026',
    client: 'GradeFlow Zimbabwe',
    role: 'Product Designer & Web Engineer',
    image: `${import.meta.env.BASE_URL}assets/aistudio/1796347454385_7e1ba7b1.jpg`,
    imageClassName: 'object-cover object-center',
    imageAlt:
      'GradeFlow centralized school intelligence SaaS landing page and student analytics dashboard',
    summary:
      'A centralized school intelligence and fee-tracking platform helping academies unify student performance analytics, document workflows, and class fee monitoring.',
    challenge:
      'Replace fragmented spreadsheets and manual fee ledgers with an intuitive, trustworthy workspace for administrators, tutors, and school heads.',
    solution:
      'Built a dark-navy SaaS interface combining real-time fee status charts, class performance rings, and prioritized student intervention insights.',
    deliverables: ['SaaS Landing Page', 'School Analytics UI', 'Fee Status Dashboard'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Analytics UI'],
    liveUrl: 'https://gradeflow.co.zw',
    metrics: 'Live production education platform at gradeflow.co.zw',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    title: 'Visual Communication & Interactive Web Design',
    institution: 'Digital Product & Brand Craft',
    period: '2020 – 2024',
  },
  {
    title: 'Front-End Architecture & UI/UX Specialization',
    institution: 'Responsive Systems & Accessibility',
    period: '2024 – 2025',
  },
];

export const SKILLS: string[] = [
  'Web Design',
  'UI/UX Design',
  'Figma',
  'React & TypeScript',
  'Tailwind CSS',
  'HTML / CSS',
  'Motion & GSAP',
  'Framer',
  'Responsive Systems',
  'SEO Architecture',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding goals, audience, brand voice, and project scope.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Ideate',
    description: 'Structuring user flows, wireframes, and editorial hierarchy.',
    icon: 'lightbulb',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Crafting bold visual interfaces focused on clarity and contrast.',
    icon: 'pen',
  },
  {
    number: '04',
    title: 'Develop',
    description: 'Building fast, responsive, accessible web apps with clean code.',
    icon: 'code',
  },
  {
    number: '05',
    title: 'Deliver',
    description: 'Auditing performance, deploying live, and refining details.',
    icon: 'send',
  },
];

export const MANIFESTO = {
  quote: 'Good design is not just how it looks, but how it works.',
  signature: 'Chicco',
  cta: "Let's create something great together",
};
