import { projects } from '../projects.js';
import { RAW_CONTENT_DATA } from '../components/canvas/rooms/Studio/contentData.js';

export const PROFILE = {
  name: 'Himanshu Chandola',
  shortMark: 'HC',
  role: 'Product Designer | UI/UX Designer',
  tagline: 'Crafting user-centered digital products, intuitive UX flows & responsive design systems.',
  bio: "I'm Himanshu, a Product Designer and UI/UX Designer who enjoys creating meaningful, intuitive and user-friendly digital experiences. I love exploring ideas, solving problems and turning them into thoughtful designs.",
  philosophy:
    'I approach digital product design with empathy, curiosity, and analytical clarity. Impactful product design stems from thorough user research, clean information architecture, rapid iterative prototyping, and close collaboration between design and development.',
  location: 'Uttarakhand & Gurugram, India',
  email: 'himanshuchandola.design@gmail.com',
  phoneDisplay: '+91 81711 82424',
  whatsappUrl: 'https://wa.me/918171182424',
  linkedinUrl: 'https://www.linkedin.com/in/himanshu-chandola-1b80a3292/',
  linkedinLabel: 'linkedin.com/in/himanshu-chandola-1b80a3292',
  resumeUrl: '/resume.pdf',
  portraitPhoto: '/images/profile-himanshu.webp',
  portraitAlt: 'Himanshu Chandola — Product Designer | UI/UX Designer',
  travelPhoto: '/images/himanshu-travel.webp',
  travelAlt: 'Himanshu Chandola — Travel & Exploring',
  cloudAvatar: '/textures/about/awatarnachmurce.webp',
};

export const EXPERIENCE = [
  {
    id: 'pahadi-phula',
    company: 'Pahadi Phula Production',
    role: 'UI/UX & Product Designer Intern',
    period: '15 Jan 2026 – 25 Oct 2026',
    summary:
      'Translated product requirements and ideas into structured, user-focused experiences. Designed user flows, wireframes, responsive interfaces, and interactive prototypes using Figma.',
    highlights: [
      'Information architecture & navigation systems',
      'Content & visual hierarchy',
      'Responsive UI & interaction patterns',
    ],
  },
  {
    id: 'transorg',
    company: 'TransOrg Analytics',
    role: 'Junior Product Designer Intern',
    period: '15 Jul 2025 – 5 Jan 2026',
    summary:
      'Refined wireframes and interface designs through iterative product cycles, focusing on clarity, usability improvements, and developer-ready handoffs.',
    highlights: [
      'Wireframing & iterative UI design',
      'Usability improvements across product flows',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Computer Applications (BCA)',
  specialization: 'Full Stack Development',
  institution: 'Dev Bhoomi Uttarakhand University',
  period: '2023 – 2026',
};

export const DESIGN_APPROACH = [
  {
    number: '01',
    title: 'User-Centered Thinking',
    note: 'Starting with real human needs, context, and clear problem framing before pixels.',
  },
  {
    number: '02',
    title: 'Creative Problem Solving',
    note: 'Exploring multiple paths through sketching, user flows, and rapid prototyping.',
  },
  {
    number: '03',
    title: 'Simplicity & Clarity',
    note: 'Stripping friction so interfaces feel effortless, honest, and easy to act on.',
  },
];

// Enrich project metadata from projects.js without duplicating URLs or descriptions
const PROJECT_META = {
  pahadgrow: {
    index: '01',
    category: 'Product Design & Full Stack',
    tags: ['User Research', 'UI/UX Architecture', 'React', 'Tailwind CSS'],
  },
  maadunagiri: {
    index: '02',
    category: 'Product Design & Client Web',
    tags: ['Mobile-First UX', 'WhatsApp Booking', 'React', 'Tailwind CSS'],
  },
  jatrigo: {
    index: '03',
    category: 'Mobile App Design',
    tags: ['Figma', 'Ride Booking Flow', 'Mobile UI'],
  },
  enno: {
    index: '04',
    category: 'Mobile App Design',
    tags: ['Figma', 'Social Discovery', 'Mobile UI'],
  },
  money: {
    index: '05',
    category: 'Mobile App Design',
    tags: ['Figma', 'Gamified Learning', 'Google Play'],
  },
};

export const MOBILE_PROJECTS = projects.map((p, idx) => ({
  ...p,
  index: PROJECT_META[p.id]?.index || String(idx + 1).padStart(2, '0'),
  category: PROJECT_META[p.id]?.category || p.subtitle,
  tags: PROJECT_META[p.id]?.tags || ['UI/UX Design'],
  primaryUrl: p.liveUrl || p.url,
  primaryLabel: p.action || 'Live Website',
}));

export const SKILL_GROUPS = [
  {
    id: 'design',
    title: 'Design Disciplines',
    items: [
      'Product Design',
      'UI/UX Design',
      'Wireframing',
      'Interactive Prototyping',
      'User Research',
      'User Flows',
      'Information Architecture',
      'Interaction Design',
      'Design Systems',
      'Usability',
      'Visual Hierarchy',
      'Responsive Web Design',
    ],
  },
  {
    id: 'tools',
    title: 'Design Tools',
    items: ['Figma', 'FigJam', 'Framer', 'Canva', 'VS Code', 'GitHub'],
  },
  {
    id: 'frontend',
    title: 'Frontend & Web',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
  },
  {
    id: 'ai',
    title: 'AI Concepts',
    items: ['Generative AI', 'LLM Fundamentals', 'Prompt Engineering', 'AI-Assisted Workflows', 'Human-AI Interaction'],
  },
];

export const HOBBIES = RAW_CONTENT_DATA.map((item, idx) => ({
  ...item,
  index: String(idx + 1).padStart(2, '0'),
  shortTitle: item.title.replace(/^\d+\s*—\s*/, ''),
}));

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home', route: '/' },
  { id: 'projects', label: 'Projects', route: '/gallery' },
  { id: 'about', label: 'About', route: '/about' },
  { id: 'skills', label: 'Skills', route: '/about' },
  { id: 'beyond', label: 'Beyond Design', route: '/studio' },
  { id: 'contact', label: 'Contact', route: '/contact' },
];
