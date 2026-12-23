export interface TechCategory {
  id: string;
  title: string;
  accent: string;
  bgTint: string;
  description: string;
  items: {
    name: string;
    focus: 'Core' | 'Building With' | 'Exploring';
  }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  stack: string[];
  features: string[];
  repoUrl?: string;
  repoName: string;
  repoVisibility: 'Public' | 'Private';
  primaryLanguage: string;
  repoNote?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  accentColor: string;
  cardBg: string;
}

export interface LanguageTechGroup {
  group: string;
  accent: string;
  items: string[];
}

export const ABOUT_FACTS = [
  {
    label: 'Degree',
    value: 'BCA',
    detail: 'Full Stack Web Development & Mobile Applications',
    color: '#2455F5',
  },
  {
    label: 'Mindset',
    value: '0 → 1',
    detail: 'Product builder turning raw ideas into interactive software',
    color: '#FF7138',
  },
  {
    label: 'Craft',
    value: '3D + Web',
    detail: 'Blending Three.js motion graphics with full-stack engineering',
    color: '#FFD84D',
  },
  {
    label: 'Core Focus',
    value: 'AI & DSA',
    detail: 'AI-powered apps, automation workflows, and strong fundamentals',
    color: '#A78BFA',
  },
];

export const INTERESTS = [
  'Full-Stack Development',
  'AI-Powered Applications',
  'Product Development',
  'Web Technologies',
  'Data Structures & Algorithms',
  'Automation & Integrations',
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    accent: '#2455F5',
    bgTint: '#EEF3FF',
    description: 'Core programming and markup languages across web, backend, and DSA.',
    items: [
      { name: 'JavaScript', focus: 'Core' },
      { name: 'TypeScript', focus: 'Core' },
      { name: 'Python', focus: 'Core' },
      { name: 'Java', focus: 'Building With' },
      { name: 'C', focus: 'Building With' },
      { name: 'SQL', focus: 'Building With' },
      { name: 'HTML', focus: 'Core' },
      { name: 'CSS', focus: 'Core' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    accent: '#FF7138',
    bgTint: '#FFF2EC',
    description: 'Component architectures, reactive UI, and high-craft styling.',
    items: [
      { name: 'React', focus: 'Core' },
      { name: 'Next.js', focus: 'Building With' },
      { name: 'Tailwind CSS', focus: 'Core' },
      { name: 'Vite', focus: 'Core' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: '#A78BFA',
    bgTint: '#F4F0FF',
    description: 'APIs, server logic, and Python/Node service integrations.',
    items: [
      { name: 'Node.js', focus: 'Core' },
      { name: 'Express.js', focus: 'Building With' },
      { name: 'FastAPI', focus: 'Building With' },
      { name: 'REST APIs', focus: 'Core' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: '#55DDF5',
    bgTint: '#ECFBFE',
    description: 'Relational and document persistence layers for real-world apps.',
    items: [
      { name: 'Supabase', focus: 'Core' },
      { name: 'PostgreSQL', focus: 'Building With' },
      { name: 'MongoDB', focus: 'Building With' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    accent: '#FFD84D',
    bgTint: '#FFFBEB',
    description: 'Version control, API testing, interface design, and cloud shipping.',
    items: [
      { name: 'Git', focus: 'Core' },
      { name: 'GitHub', focus: 'Core' },
      { name: 'VS Code', focus: 'Core' },
      { name: 'Postman', focus: 'Building With' },
      { name: 'Vercel', focus: 'Core' },
      { name: 'Figma', focus: 'Building With' },
    ],
  },
];

export const LANGUAGES_AND_TECHNOLOGIES: LanguageTechGroup[] = [
  {
    group: 'Languages',
    accent: '#2455F5',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C', 'HTML', 'CSS', 'SQL'],
  },
  {
    group: 'Frameworks & Runtime',
    accent: '#FF7138',
    items: ['React', 'Node.js', 'Express.js', 'Vite', 'Tailwind CSS'],
  },
  {
    group: 'Databases & Cloud Tools',
    accent: '#55DDF5',
    items: ['MongoDB', 'Supabase', 'PostgreSQL', 'Git', 'GitHub', 'Vercel'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sharedish',
    number: '01',
    title: 'ShareDish',
    subtitle: 'Food Waste Management System',
    badge: 'Hackathon Project',
    description:
      'A Food Waste Management System developed during the Adhvit Hackathon to connect surplus food donors with local communities and distribution volunteers.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    features: [
      'Surplus food listing & real-time availability status',
      'Donor-to-receiver coordination workflow',
      'Location-aware pickup & distribution tracking',
      'Responsive interface built for rapid field usage',
    ],
    repoUrl: 'https://github.com/anikettank/adhvit_hackathon_pu',
    repoName: 'adhvit_hackathon_pu',
    repoVisibility: 'Public',
    primaryLanguage: 'TypeScript',
    liveUrl: 'https://share-dish.vercel.app/',
    screenshotUrl: '/images/projects/sharedish.webp',
    accentColor: '#FF7138',
    cardBg: '#FFF4EE',
  },
  {
    id: 'mplads-sentinel',
    number: '02',
    title: 'MPLADS Sentinel',
    subtitle: 'Fraud & Anomaly Detection Platform',
    badge: 'Smart India Hackathon Project',
    description:
      'An anomaly and fraud detection platform designed to identify suspicious patterns and irregularities in MPLADS-related project data.',
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Data Analytics'],
    features: [
      'Automated anomaly & outlier flagging on project data',
      'Constituency-level fund utilization insights',
      'Interactive risk-scoring dashboard for review',
      'Structured ingestion of public expenditure records',
    ],
    repoUrl: 'https://github.com/anikettank/mplad_sih',
    repoName: 'mplad_sih',
    repoVisibility: 'Public',
    primaryLanguage: 'TypeScript',
    liveUrl: 'https://mpladsih.vercel.app/',
    screenshotUrl: '/images/projects/mplads.webp',
    accentColor: '#2455F5',
    cardBg: '#EEF3FF',
  },
  {
    id: 'sparsh-holidays',
    number: '03',
    title: 'Sparsh Holidays',
    subtitle: 'Travel & Tourism Website',
    badge: 'Travel Website',
    description:
      'A travel and tourism website designed to provide an engaging experience for exploring destinations and travel-related services.',
    stack: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    features: [
      'Curated destination & holiday package showcase',
      'Visual itinerary cards with clear travel highlights',
      'Responsive browsing across desktop and mobile',
      'Direct trip inquiry call-to-action flow',
    ],
    repoUrl: 'https://github.com/anikettank/sparsh_holidays',
    repoName: 'sparsh_holidays',
    repoVisibility: 'Private',
    primaryLanguage: 'JavaScript',
    liveUrl: 'https://sparshholidays.vercel.app/',
    screenshotUrl: '/images/projects/sparsh.webp',
    accentColor: '#55DDF5',
    cardBg: '#ECFBFE',
  },
  {
    id: 'decor-and-props',
    number: '04',
    title: 'Decor and Props',
    subtitle: 'Wedding Decoration & Event Props Showcase',
    badge: 'Business Website / E-commerce Demo',
    description:
      'A modern website concept for a wedding decoration and event props business, showcasing products and providing a structured browsing experience.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    features: [
      'Structured wedding decor & event props catalogue',
      'Category filtering for rapid client browsing',
      'Business inquiry & quote-ready presentation',
      'Mobile-friendly layout for event planners',
    ],
    repoUrl: 'https://github.com/anikettank/RajDecorAndProps',
    repoName: 'RajDecorAndProps',
    repoVisibility: 'Private',
    primaryLanguage: 'TypeScript',
    liveUrl: 'https://decor-and-props-demo.vercel.app/',
    screenshotUrl: '/images/projects/decor-and-props.webp',
    accentColor: '#FFD84D',
    cardBg: '#FFFBEB',
  },
  {
    id: 'spendly',
    number: '05',
    title: 'Spendly',
    subtitle: 'Personal Finance Management Application',
    badge: 'Personal Finance App',
    description:
      'A personal expense tracking application designed to help users manage expenses, organize transactions, monitor budgets and understand their spending.',
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      'Expense management with category breakdown',
      'Monthly budgeting & spending threshold tracking',
      'Savings goals & transaction organization',
      'Visual analytics & recurring transactions support',
    ],
    repoName: 'Spendly',
    repoVisibility: 'Private',
    primaryLanguage: 'TypeScript',
    repoNote: 'Private repository — URL configurable in portfolio.ts',
    accentColor: '#A78BFA',
    cardBg: '#F4F0FF',
  },
];
