import {
  Github,
  Linkedin,
  Mail,
  Globe,
  Code2,
  Database,
  Smartphone,
  Cpu,
  Layers,
  Zap,
  BarChart2,
  BrainCircuit,
  Ship,
  Gamepad2,
  BookOpen,
  Sparkles,
  Terminal,
  FileSpreadsheet,
  Trophy,
  Medal,
  Award,
  BadgeCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const profile = {
  name: 'Mohamed Zaki',
  firstName: 'Mohamed',
  lastName: 'Zaki',
  role: 'Software Engineer, AI & Automation',
  tagline: 'Building automations, sales funnels and on-device AI at the intersection of software engineering and business.',
  location: 'Ras Al Khaimah, UAE',
  email: 'mohamedzaki786@icloud.com',
  phone: '+971-56-4978700',
  bio: `BSc (Hons) Software Engineering, 2:1, University of Stirling RAK. Experience includes Marketing and Automation Manager at Swift Bus App LLC, plus internships at AUGE 10X (n8n workflows, Kajabi funnels and ActiveCampaign automations) and Net Carbon Vision (machine learning).`,
  bioSecondary: `Stirling Gold Award recipient. Built a Black Friday launch email programme (111 sends, all on time), 41 Kajabi checkouts, and a privacy-first Android AI app tested with 16 users and published as a first-author IEEE conference paper.`,
  available: true,
  resumeUrl: '#',
};

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/z6ki', icon: Github },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/mohamed-zaki786', icon: Linkedin },
  { label: 'Email', href: 'mailto:mohamedzaki786@icloud.com', icon: Mail },
];

export interface Skill {
  name: string;
  icon: LucideIcon;
  level: number;
  category: 'frontend' | 'backend' | 'design' | 'tools';
}

export const skills: Skill[] = [
  { name: 'Python', icon: Terminal, level: 88, category: 'backend' },
  { name: 'Java', icon: Code2, level: 82, category: 'backend' },
  { name: 'SQL', icon: Database, level: 80, category: 'backend' },
  { name: 'TensorFlow / scikit-learn', icon: BrainCircuit, level: 78, category: 'tools' },
  { name: 'Android (Kotlin/Java)', icon: Smartphone, level: 82, category: 'frontend' },
  { name: 'Power BI', icon: BarChart2, level: 80, category: 'tools' },
  { name: 'Excel (Advanced / Macros)', icon: FileSpreadsheet, level: 85, category: 'tools' },
  { name: 'Orange ML / CRISP-DM', icon: Sparkles, level: 75, category: 'tools' },
  { name: 'Data Visualization', icon: BarChart2, level: 80, category: 'tools' },
  { name: 'Machine Learning', icon: BrainCircuit, level: 78, category: 'backend' },
  { name: 'AXS Marine / Danaos', icon: Ship, level: 72, category: 'tools' },
  { name: 'SEO & Digital Strategy', icon: Globe, level: 70, category: 'frontend' },
];

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  paperUrl?: string;
  image: string;
  accent: string;
  year: string;
}

export const projects: Project[] = [
  {
    title: 'WatchTime.AH',
    description: 'Website, marketing, full tracking and automation for a UAE watch retailer.',
    longDescription:
      'Completed project for WatchTime.AH, a watch retailer in the UAE. Covers the website, with a browsable collection, a watch-finder quiz, WhatsApp enquiries and a sell-your-watch form, plus marketing, full tracking and automation. Tracking runs on Google Analytics 4, Microsoft Clarity and Meta Pixel, with a cookie consent choice for visitors.',
    tags: ['Tracking', 'Automation', 'PHP', 'MySQL', 'GA4', 'Microsoft Clarity', 'Meta Pixel'],
    liveUrl: 'https://watchtimeah.com',
    image: `${import.meta.env.BASE_URL}projects/watchtime.jpg`,
    accent: 'from-amber-300 to-yellow-600',
    year: '2026',
  },
  {
    title: 'SnapStyle.ai',
    description: 'Privacy-first Android AI outfit recommendation system with on-device garment detection and skin-tone analysis.',
    longDescription:
      'Built a privacy-first Android outfit recommendation app with on-device garment detection, and skin tone analysis. Used YOLO/TensorFlow Lite, MediaPipe, and ML Kit for local image processing. Implemented rule-based skin tone analysis and seasonal palette matching without cloud dependency. Evaluated with 16 users, achieving a mean SUS score of 82.97. Published as a first-author paper at ICOSEC 2026 on IEEE Xplore.',
    tags: ['Android', 'TensorFlow Lite', 'YOLO', 'MediaPipe', 'ML Kit', 'SQLite', 'Kotlin'],
    paperUrl: 'https://ieeexplore.ieee.org/document/11735737',
    image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=900',
    accent: 'from-pink-400 to-rose-500',
    year: '2025',
  },
  {
    title: 'Stirling Samurai',
    description: '2D Java platformer game with animated characters, tilemap levels, gravity & collision detection.',
    longDescription:
      'Java Swing 2D platformer featuring animated player and enemies, tilemap levels, and gravity/collision detection. Includes parallax cloud scrolling, sound effects and BGM, and a modular OOP architecture across 2 complete levels. Full keyboard controls with a zip download available in the repo. Demonstrates game logic, Java Swing graphics, and event handling.',
    tags: ['Java', 'Java Swing', 'Game Dev', 'OOP', 'Physics Engine'],
    githubUrl: 'https://github.com/z6ki/StirlingSamurai',
    image: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=900',
    accent: 'from-amber-400 to-orange-500',
    year: '2024',
  },
  {
    title: 'Android Diary App',
    description: 'Full CRUD diary app with ViewPager2 tabs, SQLite, image picker, and responsive layouts.',
    longDescription:
      'Full CRUD diary app with ViewPager2 tabs (Date/Entry/View), SQLite database, and search/sort functionality. Features an image picker with internal storage upload and display, and landscape-responsive layouts. Built with modern Android architecture: fragments, RecyclerView, and responsive UI design. University of Stirling project showcasing mobile development proficiency.',
    tags: ['Android', 'Kotlin', 'SQLite', 'RecyclerView', 'ViewPager2'],
    githubUrl: 'https://github.com/z6ki/Android-Diary-App',
    image: 'https://images.pexels.com/photos/1226398/pexels-photo-1226398.jpeg?auto=compress&cs=tinysrgb&w=900',
    accent: 'from-cyan-400 to-blue-500',
    year: '2024',
  },
  {
    title: 'AUGE Media Sorter',
    description: 'Web app that sorts a team\'s photos and videos by product and use, finds duplicates, and sorts video clips into hook, body and CTA.',
    longDescription:
      'Built and launched for the AUGE team at sort.auge10x.com. Sorts photos and videos by product and use, finds duplicate files, sorts video clips into hook, body and CTA sections, and keeps a usage log. Access is limited to company sign-in.',
    tags: ['Web app', 'Automation', 'Media sorting', 'Usage log'],
    liveUrl: 'https://sort.auge10x.com',
    image: 'https://images.pexels.com/photos/1226398/pexels-photo-1226398.jpeg?auto=compress&cs=tinysrgb&w=900',
    accent: 'from-violet-400 to-purple-600',
    year: '2026',
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  current?: boolean;
}

export const experience: Experience[] = [
  {
    role: 'AI & Automation Intern',
    company: 'AUGE 10X, Ras Al Khaimah, UAE',
    period: 'Sep 2026 – Dec 2026',
    description: 'Automation, sales funnels and launch email for a live course business.',
    highlights: [
      'Ran Black Friday launch emails across ActiveCampaign, AWeber and Kajabi: 111 sends, about 3 million emails, all on time; email drove 30 of 69 orders',
      'Built and redesigned 41 Kajabi checkouts and sales pages, including order bumps and upsell/downsell flows; 7 checkouts made €4,355 in sales',
      'Built an order bump that sold 30 times (AED 3,256)',
      'Built n8n abandoned-checkout reminders that won back 3 Black Friday orders (AED 1,389)',
      'Built 19 automations (10 in n8n, 9 in ActiveCampaign) for launches, trials and purchase follow-up',
      'Built and launched AUGE Media Sorter, a web app that sorts the team\'s photos and videos by product and use',
    ],
  },
  {
    role: 'Marketing and Automation Manager',
    company: 'Swift Bus App LLC, Dubai',
    period: 'Sep 2025 – Aug 2026',
    description: 'B2B sales and Meta ads for a UAE transport SaaS platform.',
    highlights: [
      'Ran Meta (Facebook/Instagram) click-to-WhatsApp campaigns that generated 100 operator conversations at AED 0.62 each',
      'Negotiated with software, cloud and hardware vendors to reduce recurring operating costs',
      'Passed client feedback to the engineering team to prioritise app features',
    ],
  },
  {
    role: 'Machine Learning Intern',
    company: 'Net Carbon Vision, Dubai',
    period: 'May 2025 – Sep 2025',
    description: 'Built time-series forecasting models for solar emissions prediction.',
    highlights: [
      'Built time-series forecasting models using Python, TensorFlow, and scikit-learn for solar emissions prediction using weather data',
      'Conducted EDA and feature engineering on historical weather datasets',
      'Presented weekly demos to engineering sustainability teams',
    ],
  },
  {
    role: 'IT & Dry Bulk Shipping Operations Intern',
    company: 'Team Bulk Carriers, Sharjah',
    period: 'Dec 2024 – Feb 2025',
    description: 'Supported shipping logistics and automated operational reporting.',
    highlights: [
      'Assisted in shipping logistics, including Charter Party (C/P) agreements, freight calculations, and port regulations',
      'Automated Excel-based operational reports using Developer Mode and macros to enhance efficiency',
      'Conducted financial analysis, preparing P&L reports and Off-Hire Claims, improving data accuracy',
    ],
  },
  {
    role: 'Shipping Intern',
    company: 'GAC, Ras Al Khaimah',
    period: 'Aug 2024 – Sep 2024',
    description: 'Coordinated shipments and maintained compliance documentation.',
    highlights: [
      'Coordinated and tracked shipments, ensuring timely delivery and regulatory compliance',
      'Managed shipment data with emphasis on accuracy and integrity',
      'Identified process inefficiencies and recommended improvements, developing data handling and process optimization skills',
    ],
  },
  {
    role: 'AI/ML Intern',
    company: '4i Apps Solutions, Chennai, India',
    period: 'Jul 2024 – Sep 2024',
    description: 'Developed machine learning models and AI integrations for enterprise software.',
    highlights: [
      'Developed machine learning models for business applications',
      'Conducted data analysis and visualization using Python & Orange ML',
      'Assisted in integrating AI solutions into enterprise software',
    ],
  },
  {
    role: 'Admission Counselor',
    company: 'University of Stirling, RAK',
    period: 'May 2023 – Aug 2023',
    description: 'Provided student application guidance and administrative support.',
    highlights: [
      'Provided student application evaluations and guidance',
      'Enhanced communication and interpersonal skills handling student queries',
      'Gained proficiency in Bitrix and document handling and management',
    ],
  },
];

export interface Stat {
  label: string;
  value: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { label: 'Internships', value: '6', icon: Zap },
  { label: 'Projects Built', value: '5+', icon: Layers },
  { label: 'Languages Spoken', value: '6', icon: Globe },
  { label: 'Stirling Awards', value: '3', icon: Sparkles },
];

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
];

export type AwardTier = 'gold' | 'silver' | 'bronze' | 'cert';

export interface AwardItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  tier: AwardTier;
  icon: LucideIcon;
  certificateImage?: string;
  certificateUrl?: string;
}

const certificatePath = (fileName: string) =>
  `${import.meta.env.BASE_URL}certificates/${encodeURIComponent(fileName)}`;

export const awards: AwardItem[] = [
  {
    title: 'My Stirling Gold Award',
    issuer: 'University of Stirling',
    date: 'Oct 2025',
    description:
      'Highest tier of the My Stirling Award programme — recognising outstanding achievement in academic performance, leadership, volunteering, and extracurricular excellence.',
    tier: 'gold',
    icon: Trophy,
    certificateImage: certificatePath('Gold Award.png'),
  },
  {
    title: 'My Stirling Silver Award',
    issuer: 'University of Stirling',
    date: 'Dec 2024',
    description:
      'Awarded for sustained contribution to university life, skill development, and demonstrated professional competencies beyond the classroom.',
    tier: 'silver',
    icon: Medal,
    certificateImage: certificatePath('Silver Award.png'),
  },
  {
    title: 'My Stirling Bronze Award',
    issuer: 'University of Stirling',
    date: 'Jan 2024',
    description:
      'Foundation tier of the My Stirling Award, recognising active engagement in university programmes and initial leadership and volunteering activities.',
    tier: 'bronze',
    icon: Award,
    certificateImage: certificatePath('Bronze Award.png'),
  },
];

export const certifications: AwardItem[] = [
  {
    title: '2D Game Design and Development',
    issuer: 'LinkedIn Learning',
    date: 'Mar 2025',
    description: 'Course on game design for 2D games (1 h 9 min).',
    tier: 'cert',
    icon: Gamepad2,
    certificateImage: certificatePath('2d-game-design-development.png'),
    certificateUrl: certificatePath('2d-game-design-development.pdf'),
  },
  {
    title: 'Python Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'Aug 2024',
    description: 'Core Python programming course (4 h 22 min).',
    tier: 'cert',
    icon: Terminal,
    certificateImage: certificatePath('python-essential-training.png'),
    certificateUrl: certificatePath('python-essential-training.pdf'),
  },
  {
    title: 'Software Design: Modeling with UML',
    issuer: 'LinkedIn Learning',
    date: 'Sep 2024',
    description: 'UML modelling for software design (1 h 41 min).',
    tier: 'cert',
    icon: Layers,
    certificateImage: certificatePath('software-design-uml.png'),
    certificateUrl: certificatePath('software-design-uml.pdf'),
  },
  {
    title: 'Java Object-Oriented Programming',
    issuer: 'LinkedIn Learning',
    date: 'Sep 2024',
    description: 'Classes, objects and OOP in Java (2 h).',
    tier: 'cert',
    icon: Code2,
    certificateImage: certificatePath('java-object-oriented-programming.png'),
    certificateUrl: certificatePath('java-object-oriented-programming.pdf'),
  },
  {
    title: 'Programming Foundations: Fundamentals',
    issuer: 'LinkedIn Learning',
    date: 'Jul 2025',
    description: 'Core programming concepts (3 h 11 min).',
    tier: 'cert',
    icon: Cpu,
    certificateImage: certificatePath('programming-foundations-fundamentals.png'),
    certificateUrl: certificatePath('programming-foundations-fundamentals.pdf'),
  },
  {
    title: 'Artificial Intelligence Foundations: Machine Learning',
    issuer: 'LinkedIn Learning',
    date: 'Sep 2024',
    description: 'Machine learning fundamentals (1 h 50 min).',
    tier: 'cert',
    icon: BrainCircuit,
    certificateImage: certificatePath('ai-foundations-machine-learning.png'),
    certificateUrl: certificatePath('ai-foundations-machine-learning.pdf'),
  },
  {
    title: 'Android Studio Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'Nov 2025',
    description: 'Building Android apps in Android Studio (2 h 50 min).',
    tier: 'cert',
    icon: Smartphone,
    certificateImage: certificatePath('android-studio-essential-training.png'),
    certificateUrl: certificatePath('android-studio-essential-training.pdf'),
  },
  {
    title: 'Data Science Foundations: Data Mining in Python',
    issuer: 'LinkedIn Learning',
    date: 'Jul 2025',
    description: 'Data mining with Python (3 h 3 min).',
    tier: 'cert',
    icon: Database,
    certificateImage: certificatePath('data-science-foundations-python.png'),
    certificateUrl: certificatePath('data-science-foundations-python.pdf'),
  },
  {
    title: 'Excel Essential Training (Microsoft 365)',
    issuer: 'LinkedIn Learning',
    date: 'Oct 2024',
    description: 'Excel for Microsoft 365.',
    tier: 'cert',
    icon: FileSpreadsheet,
    certificateImage: certificatePath('excel-essential-training-365.png'),
    certificateUrl: certificatePath('excel-essential-training-365.pdf'),
  },
  {
    title: 'HTML Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'Nov 2024',
    description: 'HTML fundamentals (2 h 45 min).',
    tier: 'cert',
    icon: Globe,
    certificateImage: certificatePath('html-essential-training.png'),
    certificateUrl: certificatePath('html-essential-training.pdf'),
  },
  {
    title: 'Power BI Essential Training',
    issuer: 'LinkedIn Learning',
    date: 'Apr 2025',
    description: 'Power BI dashboards and data modelling.',
    tier: 'cert',
    icon: BarChart2,
    certificateImage: certificatePath('power-bi-essential-training.png'),
    certificateUrl: certificatePath('power-bi-essential-training.pdf'),
  },
  {
    title: 'Microsoft 365: Administration',
    issuer: 'LinkedIn Learning',
    date: 'Aug 2024',
    description: 'Microsoft 365 administration (1 h 55 min).',
    tier: 'cert',
    icon: Layers,
    certificateImage: certificatePath('microsoft-365-administration.png'),
    certificateUrl: certificatePath('microsoft-365-administration.pdf'),
  },
  {
    title: 'Predictive Analytics Essential Training: Data Mining',
    issuer: 'LinkedIn Learning',
    date: 'Oct 2024',
    description: 'Predictive analytics and data mining with CRISP-DM.',
    tier: 'cert',
    icon: BarChart2,
    certificateImage: certificatePath('predictive-analytics-data-mining.png'),
    certificateUrl: certificatePath('predictive-analytics-data-mining.pdf'),
  },
  {
    title: 'Top 10 Skills for NLP Specialists',
    issuer: 'LinkedIn Learning',
    date: 'Sep 2024',
    description: 'Natural language processing skills (26 min).',
    tier: 'cert',
    icon: Sparkles,
    certificateImage: certificatePath('top-10-nlp-skills.png'),
    certificateUrl: certificatePath('top-10-nlp-skills.pdf'),
  },
  {
    title: 'Introduction to C++',
    issuer: 'Simplilearn',
    date: 'May 2024',
    description: 'C++ programming basics.',
    tier: 'cert',
    icon: Terminal,
    certificateImage: certificatePath('intro-cpp-simplilearn.png'),
    certificateUrl: certificatePath('intro-cpp-simplilearn.pdf'),
  },
];

