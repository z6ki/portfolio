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
  role: 'BSc Software Engineering Student & AI/ML Enthusiast',
  tagline: 'Building intelligent systems at the intersection of software engineering, AI, and data.',
  location: 'Ras Al Khaimah, UAE',
  email: 'mohamedzaki786@icloud.com',
  phone: '+971-56-4978700',
  bio: `BSc Software Engineering student at University of Stirling RAK. Interned at 4i Apps Solutions (IT & AI/ML), Net Carbon Vision (Machine Learning), and Team Bulk Carriers (Ship Operations & IT). Skilled in cloud computing, IT operations, and problem-solving.`,
  bioSecondary: `Passionate about technology, innovation, and continuous learning. Built TensorFlow time-series models, privacy-first Android AI apps, and automated Excel reports. My Stirling Gold Award recipient.`,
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
  liveUrl: string;
  githubUrl: string;
  image: string;
  accent: string;
  year: string;
}

export const projects: Project[] = [
  {
    title: 'SnapStyle.ai',
    description: 'Privacy-first Android AI outfit recommendation system with on-device garment detection and skin-tone analysis.',
    longDescription:
      'Built a privacy-first Android outfit recommendation app with on-device garment detection, skin tone analysis, and body-shape estimation. Used YOLO/TensorFlow Lite, MediaPipe, and ML Kit for local image processing. Implemented rule-based skin tone analysis and seasonal palette matching without cloud dependency. Evaluated with 16 users, achieving a mean SUS score of 82.97.',
    tags: ['Android', 'TensorFlow Lite', 'YOLO', 'MediaPipe', 'ML Kit', 'SQLite', 'Kotlin'],
    liveUrl: 'https://github.com/z6ki/SnapStyleAI',
    githubUrl: 'https://github.com/z6ki/SnapStyleAI',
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
    liveUrl: 'https://github.com/z6ki/StirlingSamurai',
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
    liveUrl: 'https://github.com/z6ki/Android-Diary-App',
    githubUrl: 'https://github.com/z6ki/Android-Diary-App',
    image: 'https://images.pexels.com/photos/1226398/pexels-photo-1226398.jpeg?auto=compress&cs=tinysrgb&w=900',
    accent: 'from-cyan-400 to-blue-500',
    year: '2024',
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
    role: 'Machine Learning Intern',
    company: 'Net Carbon Vision, Dubai',
    period: 'May 2025 – Sep 2025',
    description: 'Built time-series forecasting models for solar emissions prediction.',
    highlights: [
      'Built time-series forecasting models using Python, TensorFlow, and scikit-learn for solar emissions prediction using weather data',
      'Conducted EDA and feature engineering on historical weather datasets',
      'Presented weekly demos to engineering sustainability teams',
    ],
    current: true,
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
  { label: 'Internships', value: '5', icon: Zap },
  { label: 'Projects Built', value: '3+', icon: Layers },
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
    title: 'Android Studio Development',
    issuer: 'Verified Certification',
    date: 'Nov 2025',
    description:
      'Certified in Android application development covering Kotlin/Java, Jetpack components, SQLite, UI/UX design, and publishing workflows.',
    tier: 'cert',
    icon: Smartphone,
    certificateImage: certificatePath('android-studio-development.jpg'),
    certificateUrl: certificatePath('android-studio-development.pdf'),
  },
  {
    title: 'Power BI',
    issuer: 'Verified Certification',
    date: 'Apr 2025',
    description:
      'Certified in Microsoft Power BI — interactive dashboards, DAX measures, data modelling, Power Query transformations, and business intelligence reporting.',
    tier: 'cert',
    icon: BarChart2,
    certificateImage: certificatePath('power-bi.jpg'),
    certificateUrl: certificatePath('power-bi.pdf'),
  },
  {
    title: 'AI/ML Foundations',
    issuer: 'Verified Certification',
    date: 'Sep 2024',
    description:
      'Certified in AI and Machine Learning fundamentals — supervised/unsupervised learning, neural networks, model evaluation, Python (scikit-learn, TensorFlow), and practical data pipelines.',
    tier: 'cert',
    icon: BrainCircuit,
    certificateImage: certificatePath('ai-ml-foundations.jpg'),
    certificateUrl: certificatePath('ai-ml-foundations.pdf'),
  },
];
