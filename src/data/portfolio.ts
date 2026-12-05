// Single source of truth for all portfolio content.
// Content is taken from the resume and project brief. Edit here, not in components.

export type Domain = 'Full Stack' | 'AI & ML' |'Python';

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: Domain;
  summary: string;
  tech: string[];
  highlights: string[];
  /** Leave undefined until a real URL exists; the button is hidden when missing. */
  repoUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export const profile = {
  name: 'Suruthi S',
  title: 'Python Backend Developer | Software Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'shuruthi04@gmail.com',
  phone: '9025010324',
  // International format for tel: links. +91 (India) is assumed from the Chennai location.
  phoneTel: '+919025010324',
  linkedin: 'https://www.linkedin.com/in/suruthi-s-6b9933373/',
  github: 'https://github.com/Suruthi3008',
  resumeUrl: '/resume.pdf',
  headline: 'Building Digital Experiences. Engineering Intelligent Solutions.',
  intro:
    'I build scalable backend systems, modern web applications and intelligent software solutions that turn ideas into reality.',
  heroBadges: ['FastAPI', 'PostgreSQL', 'JWT Auth', 'Docker'],
  // Stats taken from the resume.
  heroStats: [
    { value: '117', label: 'Automated tests in JobPilot AI' },
    { value: '2', label: 'Industry internships' },
    { value: '8.08', label: 'B.Tech CGPA' },
    { value: '2026', label: 'Graduation year' },
  ],
  about:
    "I'm a software developer passionate about building practical digital products. I enjoy working across backend systems, frontend experiences and AI-powered applications. I focus on transforming ideas into functional, user-friendly software.",
  summary:
    'Python Backend Developer with hands-on experience building RESTful APIs and database-driven applications using Python, FastAPI, SQLAlchemy, and PostgreSQL. Experienced in implementing JWT authentication, role-based access control, WebSockets, and backend integrations. Skilled in developing full-stack applications using React.js and building reliable, testable software with Git, Docker, and CI/CD workflows.',
  specs: [
    { label: 'Name', value: 'Suruthi S' },
    { label: 'Location', value: 'Chennai, India' },
    { label: 'Education', value: 'B.Tech Information Technology' },
    { label: 'Graduation & Focus', value: '2026 · Backend & Full-Stack' },
  ],
  contactIntro:
    "I'm always interested in meaningful projects, innovative ideas and opportunities to build impactful software.",
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups: SkillGroup[] = [
  { category: 'Programming', items: ['Python', 'JavaScript'] },
  { category: 'Frontend', items: ['HTML', 'CSS', 'React.js'] },
  { category: 'Backend', items: ['FastAPI', 'REST APIs'] },
  { category: 'Database', items: ['MySQL', 'PostgreSQL'] },
  { category: 'ORM & Tools', items: ['SQLAlchemy', 'Alembic', 'Git', 'GitHub', 'Postman', 'VS Code'] },
  { category: 'Engineering Concepts', items: ['OOP', 'Data Structures & Algorithms', 'SDLC', 'JWT', 'RBAC'] },
  { category: 'DevOps', items: ['Docker', 'GitHub Actions', 'CI/CD'] },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Software Developer Intern',
    company: 'Codework',
    location: 'Chennai',
    period: 'July 2026 – October 2026',
    highlights: [
      'Developed backend applications and REST APIs using Python and FastAPI.',
      'Implemented authentication and authorization with JWT, plus PostgreSQL operations through SQLAlchemy.',
      'Built WebSockets, webhooks, and email notification integrations.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: "Dvein's Innovation",
    location: 'Chennai',
    period: 'August 2025 – September 2025',
    highlights: [
      'Developed and maintained responsive web applications using HTML, CSS, JavaScript, and React.js.',
      'Integrated REST APIs for frontend-backend communication and debugged applications to improve functionality and user experience.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'jobpilot-ai',
    title: 'JobPilot AI: AI-Assisted Job Application Tracker',
    domain: 'Full Stack',
    summary:
      'A full-stack job application tracking platform with intelligent job matching and application management.',
    tech: ['FastAPI', 'React', 'PostgreSQL', 'Docker'],
    highlights: [
      'Full-stack job tracker with JWT auth, Kanban pipeline, resume parsing, and explainable match scoring.',
      'REST APIs with async SQLAlchemy, an AI layer with rule-based fallback, and analytics.',
      'Dockerised stack with CI/CD via GitHub Actions and 117 automated tests.',
    ],
  },
  {
    id: 'billing management',
    title: 'Billing & Management System',
    domain: 'Full Stack',
    summary:
      'A Web-based billing and management system built to track expenses and monitor the financial report of operational cost.',
    tech: ['Python','FastAPI', 'React', 'PostgreSQL', 'Neon DB'],
    highlights: [
      'Developed dynamic billing functionality supporting hourly, daily and monthly pricing calculations.',
      'Implemented expense tracking and financial reporting to monitor operational costs, monthly income and buisness profitability.',
      'Integrated Neon DB(PostgreSQL) for cloud-based data storage and designed a responsive interface for multi-device accessibility.',
    ],
  },
  {
    id: 'pose-estimation',
    title: 'Human Pose Estimation for Sports Injury Prevention',
    domain: 'AI & ML',
    summary:
      'An AI-based posture analysis system designed to detect injury-prone movements using computer vision.',
    tech: ['Python', 'MediaPipe','NumPy','OpenCV', 'Streamlit'],
    highlights: [
      'Built an AI system using MediaPipe to extract skeletal key points from video and flag injury-prone postures in real time.',
      'Implemented a spatiotemporal transformer (FG-STTrans) for spatial and temporal motion analysis across frames',
      'Classified postures as Safe or Risk-prone and surfaced real-time alerts through a Streamlit interface.',
    ],
  },

  {
    id: 'Inventory',
    title: 'Inventory management-Backend',
    domain: 'Python',
    summary:
      'Developed 10+ REST APIs with JWT authentication, role-based access control, and real-time inventory tracking.',
    tech: ['Python', 'FastAPI','PostgreSQL'],
    highlights: [
      'Developed an Inventory Management System to manage product details, stock levels, and inventory transactions efficiently.',
      'Implemented CRUD operations for product management, including adding, updating, viewing, and deleting inventory records.',
      'Integrated PostgreSQL for database management and SQLAlchemy for efficient data handling.',
    ],
  },
];

export const projectFilters: ('All' | Domain)[] = ['All', 'Full Stack', 'AI & ML'];

export const education: EducationItem = {
  degree: 'Bachelor of Technology in Information Technology',
  institution: 'Anand Institute of Higher Technology',
  location: 'Chennai',
  period: 'November 2022 – May 2026',
  cgpa: '8.08',
};

export const certifications: CertificationItem[] = [
  { name: 'Full Stack Development', issuer: 'Greens Technology' },
  { name: 'Python Course', issuer: 'Infosys Springboard' },
];
