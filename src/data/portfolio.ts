export const profile = {
  name: 'Praful Wagh',
  title: 'Full Stack Developer',
  tagline: 'Building scalable web experiences with clean code & thoughtful design',
  experience: '4+ Years',
  email: 'prafullwagh31@email.com',
  location: 'Available Worldwide',
  availability: 'Open to opportunities',
  bio: `I'm a Full Stack Developer with 4 years of hands-on experience crafting robust web applications end to end. I specialize in JavaScript ecosystems — React on the frontend and Node.js on the backend — while also leveraging Python for APIs, automation, and data-driven features.

I care about performant UIs, maintainable architecture, and shipping products that users actually enjoy. From MVPs to production systems, I bring ideas to life with pragmatic engineering and a sharp eye for detail.`,
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    email: 'mailto:prafullwagh31@email.com',
  },
};

export const stats = [
  { label: 'Years Experience', value: '4+' },
  { label: 'Projects Delivered', value: '1+' },
  { label: 'Happy Clients', value: '2+' },
  { label: 'Technologies', value: '20+' },
];

export const skills = {
  frontend: [
    { name: 'React.js', level: 92 },
    { name: 'JavaScript (ES6+)', level: 95 },
    { name: 'TypeScript', level: 85 },
    { name: 'HTML5 & CSS3', level: 94 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Next.js', level: 82 },
  ],
  backend: [
    { name: 'Node.js', level: 90 },
    { name: 'Python', level: 88 },
    { name: 'Express.js', level: 88 },
    { name: 'REST APIs', level: 93 },
    { name: 'GraphQL', level: 75 },
    { name: 'Django / FastAPI', level: 80 },
  ],
  tools: [
    { name: 'MongoDB', level: 85 },
    { name: 'PostgreSQL', level: 82 },
    { name: 'Git & GitHub', level: 94 },
    { name: 'Docker', level: 78 },
    { name: 'AWS / Cloud', level: 72 },
    { name: 'CI/CD', level: 76 },
  ],
};

export const techStack = [
  'JavaScript', 'Python', 'React.js', 'Node.js', 'TypeScript', 'Express',
  'MongoDB', 'PostgreSQL', 'Tailwind', 'Redux', 'REST APIs', 'Git',
  'Docker', 'AWS', 'FastAPI', 'Django', 'JWT', 'Socket.io',
];

export const experiences = [
  {
    role: 'Web Developer',
    company: 'Groots Software Technologies Pvt Ltd',
    period: '2025 — Present',
    type: 'Full-time',
    description:
      'Working on development of SaaS products using React, Node.js, and Python microservices. Improved API response times by 40% and clean architecture practices.',
    highlights: ['React + Node microservices', 'Performance optimization', 'Team mentorship'],
  },
  {
    role: 'Junior Web Developer',
    company: 'Kanexy Pvt Ltd',
    period: '2022 — 2024',
    type: 'Full-time',
    description:
      'Started my professional journey building landing pages and web apps with JavaScript and React. Collaborated with designers and backend teams to deliver pixel-perfect, accessible interfaces on tight timelines. Built and maintained full-stack features for e-commerce and internal tooling platforms. Designed RESTful APIs, integrated third-party services, and shipped responsive React interfaces used by thousands of daily users.',
    highlights: ['React UI development', 'Agile collaboration', 'Client websites','E-commerce platforms', 'REST API design', 'Third-party integrations'],
  },
];

export const projects = [
  {
    id: 1,
    title: 'FlowBoard Analytics',
    subtitle: 'Real-time SaaS Dashboard',
    description:
      'A full-stack analytics platform with live charts, role-based access, and customizable widgets. Built for product teams who need clarity without complexity.',
    image: '/images/project-dashboard.jpg',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
    gradient: 'from-cyan-500/20 to-violet-500/20',
    accent: 'cyan',
    links: { live: '#', github: '#' },
    featured: true,
  },
  {
    id: 2,
    title: 'ShopNest Commerce',
    subtitle: 'E-commerce Platform',
    description:
      'Scalable online store with cart, payments, inventory management, and an admin panel. Handles checkout flows, order tracking, and product catalogs smoothly.',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-violet-500/20 to-rose-500/20',
    accent: 'violet',
    links: { live: '#', github: '#' },
    featured: true,
  },
  {
    id: 3,
    title: 'TaskOrbit',
    subtitle: 'Team Productivity App',
    description:
      'Collaborative task manager with boards, deadlines, comments, and notifications. Python-powered backend services handle automation and reporting.',
    image: null,
    tags: ['React', 'Python', 'FastAPI', 'Redis'],
    gradient: 'from-emerald-500/20 to-cyan-500/20',
    accent: 'emerald',
    links: { live: '#', github: '#' },
    featured: true,
  },
  {
    id: 4,
    title: 'APIForge',
    subtitle: 'Developer Toolkit',
    description:
      'Internal tool for designing, testing, and documenting REST APIs. Features mock servers, collection sharing, and auto-generated docs.',
    image: null,
    tags: ['JavaScript', 'Node.js', 'Express'],
    gradient: 'from-amber-500/20 to-rose-500/20',
    accent: 'amber',
    links: { live: '#', github: '#' },
    featured: false,
  },
  {
    id: 5,
    title: 'PulseChat',
    subtitle: 'Realtime Messaging',
    description:
      'Lightweight chat application with rooms, typing indicators, and media sharing — optimized for low latency on Node and WebSockets.',
    image: null,
    tags: ['React', 'Node.js', 'Socket.io'],
    gradient: 'from-rose-500/20 to-violet-500/20',
    accent: 'rose',
    links: { live: '#', github: '#' },
    featured: false,
  },
  {
    id: 6,
    title: 'DataPilot Scripts',
    subtitle: 'Python Automation Suite',
    description:
      'Collection of Python utilities for data cleaning, scheduled reports, and ETL pipelines used across internal analytics workflows.',
    image: null,
    tags: ['Python', 'Pandas', 'Cron'],
    gradient: 'from-cyan-500/20 to-emerald-500/20',
    accent: 'cyan',
    links: { live: '#', github: '#' },
    featured: false,
  },
];

export const services = [
  {
    title: 'Frontend Development',
    description: 'Responsive, accessible UIs with React, modern CSS, and performance-first patterns that feel fast on every device.',
    icon: 'layout',
  },
  {
    title: 'Backend & APIs',
    description: 'Secure, scalable Node.js and Python services — REST/GraphQL APIs, auth, and clean data models built to last.',
    icon: 'server',
  },
  {
    title: 'Full Stack Apps',
    description: 'End-to-end product delivery from database design to polished UI, deployment, and ongoing iteration.',
    icon: 'layers',
  },
  {
    title: 'Performance & DX',
    description: 'Profiling, refactoring, and tooling improvements that make apps faster and codebases easier to maintain.',
    icon: 'zap',
  },
];
