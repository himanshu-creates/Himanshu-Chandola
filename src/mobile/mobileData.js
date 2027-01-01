import { projects } from '../projects.js';
import { RAW_CONTENT_DATA } from '../components/canvas/rooms/Studio/contentData.js';
import { PORTFOLIO_PROFILE } from '../data/portfolioKnowledge.js';

export const PROFILE = {
  name: PORTFOLIO_PROFILE.name,
  shortMark: 'HC',
  role: PORTFOLIO_PROFILE.role,
  tagline: 'Crafting user-centered digital products, intuitive UX flows & responsive design systems.',
  bio: PORTFOLIO_PROFILE.intro,
  philosophy:
    'I approach digital product design with empathy, curiosity, and analytical clarity. Impactful product design stems from thorough user research, clean information architecture, rapid iterative prototyping, and close collaboration between design and development.',
  location: PORTFOLIO_PROFILE.location,
  email: PORTFOLIO_PROFILE.email,
  phoneDisplay: PORTFOLIO_PROFILE.phoneDisplay,
  whatsappUrl: PORTFOLIO_PROFILE.whatsappUrl,
  linkedinUrl: PORTFOLIO_PROFILE.linkedinUrl,
  linkedinLabel: 'linkedin.com/in/himanshu-chandola-1b80a3292',
  resumeUrl: PORTFOLIO_PROFILE.resumeUrl,
  resumeFilename: PORTFOLIO_PROFILE.resumeFilename,
  portraitPhoto: '/images/profile-himanshu.webp',
  portraitAlt: 'Himanshu Chandola — Product Designer | UI/UX Designer',
  travelPhoto: '/images/himanshu-travel.webp',
  travelAlt: 'Himanshu Chandola — Travel & Exploring',
  cloudAvatar: '/textures/about/awatarnachmurce.webp',
};

export const EXPERIENCE = [
  {
    id: 'pahadi-bhula',
    company: 'Pahadi Bhula Production',
    role: 'UI/UX & Product Designer',
    type: 'Full-time',
    period: '15 Jan 2026 – 25 Dec 2026',
    summary:
      'Designed user flows, wireframes, and responsive interfaces using Figma, bridging product intent and engineering implementation.',
    highlights: [
      'User flows, wireframes & responsive UI in Figma',
      'Visual hierarchy & interaction design',
      'Design-to-development collaboration',
    ],
  },
  {
    id: 'transorg',
    company: 'TransOrg Analytics',
    role: 'Junior Product Designer',
    type: 'Internship',
    period: '15 Jul 2025 – 5 Jan 2026',
    summary:
      'Contributed to product design and user experience improvements across iterative product cycles.',
    highlights: [
      'Interface design & wireframing',
      'Product design iterations & usability support',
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

export const MOBILE_PROJECTS = projects.map((p, idx) => ({
  ...p,
  index: p.index || String(idx + 1).padStart(2, '0'),
  category: p.category || p.subtitle,
  tags: p.tags || ['UI/UX Design'],
  primaryUrl: p.liveUrl || p.url,
  primaryLabel: p.action || 'Live Website',
}));

export const SKILL_GROUPS = [
  {
    id: 'design',
    title: 'Design Disciplines',
    items: PORTFOLIO_PROFILE.skills.design,
  },
  {
    id: 'tools',
    title: 'Design Tools',
    items: PORTFOLIO_PROFILE.skills.tools,
  },
  {
    id: 'frontend',
    title: 'Frontend & Web',
    items: PORTFOLIO_PROFILE.skills.technical,
  },
  {
    id: 'ai',
    title: 'AI Concepts',
    items: PORTFOLIO_PROFILE.skills.ai,
  },
];

export const HOBBIES = RAW_CONTENT_DATA.map((item, idx) => ({
  ...item,
  index: String(idx + 1).padStart(2, '0'),
  shortTitle: item.title.replace(/^\d+\s*—\s*/, ''),
}));

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home', route: '/' },
  { id: 'projects', label: 'Projects', route: '/projects' },
  { id: 'about', label: 'About', route: '/about' },
  { id: 'skills', label: 'Skills', route: '/about' },
  { id: 'beyond', label: 'Beyond Design', route: '/studio' },
  { id: 'contact', label: 'Contact', route: '/contact' },
];
