export const PERSON = {
  wordmark: "ELISSA",
  name: "Elissa Twizeyimana",
  roleLine: "Full-Stack Software Engineer",
  subtitle: "Elissa Twizeyimana — Full-Stack Software Engineer & Founding Engineer at Domari",
  headline: "Building reliable web apps, secure backends, and clean APIs.",
  summary:
    "Software engineer with 3+ years of production experience building React and Next.js interfaces, secure Node.js and Python backends, multi-tenant authentication, and database-backed applications for teams across Japan and Africa.",
  location: "Kigali, Rwanda (Remote)",
  email: "twizelissa@gmail.com",
  phone: "+250 789 201 073",
  githubUrl: "https://github.com/twizelissa",
  githubLabel: "github.com/twizelissa",
  linkedinUrl: "https://linkedin.com/in/twizelissa",
  linkedinLabel: "linkedin.com/in/twizelissa",
};

export const ABOUT = {
  heading: "Focused on practical, production-ready software.",
  paragraphs: [
    "I am a Software Engineering honours graduate from African Leadership University with 3+ years of production experience across full-stack, frontend, and backend systems. Over two years working remotely with Japanese teams at Ready to Bloom, I shipped 9 client applications, led technical SEO and server-side rendering that contributed to a 30% increase in sales, and managed Toyota data pipelines.",
    "Across roles at Lajik Tech, Domari Ltd, Elite-HYO-Group, and Andela, I have built software people rely on every day — from a hospital platform used across nearly 50 hospitals (1,000+ users) and Kyoto City’s Japanese resident ID app to tamper-proof payment tracking and English/Arabic (RTL) multi-role dashboards.",
  ],
  highlights: [
    { label: "Focus", value: "Full-Stack, Frontend & Backend Systems" },
    { label: "Primary Stack", value: "Next.js, React, TypeScript, Node.js, PostgreSQL" },
    { label: "Education", value: "BSc (Hons) Software Engineering, ML (2026)" },
    { label: "Location", value: "Kigali, Rwanda (UTC+2, Remote Worldwide)" },
  ],
};

export const SKILLS = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "React Native",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "Supabase",
  "RESTful APIs",
  "Server-Sent Events",
  "RBAC & TOTP MFA",
  "OAuth 2.0 & JWT",
  "Argon2id & SHA-256",
  "Tailwind CSS",
  "English / Arabic RTL",
  "Technical SEO & SSR",
  "Docker",
  "GitHub Actions CI/CD",
  "Linux",
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Lajik Tech, Kigali",
    period: "Sep 2026 – Dec 2026",
    bullets: [
      "Built a multi-tenant backend and English/Arabic (RTL) web application with automated self-signup across 4 role dashboards",
      "Secured access with tenant-isolated RBAC, encrypted TOTP 2FA, Argon2id password hashing, and Redis-backed JWT sessions",
      "Engineered a SHA-256 hash-chained double-entry payment tracker that blocks overdrafts and prevents duplicate payouts",
      "Added live Server-Sent Events (SSE) syncing for POS terminals and TV displays, plus crash recovery verified across 5,000 automated test runs",
    ],
  },
  {
    role: "Founding Software Engineer",
    company: "Domari Ltd, Kigali",
    period: "Nov 2025 – Present",
    bullets: [
      "Built Kyoto Smart ID, a Japanese-language web application guiding Kyoto City residents through My Number Card steps and document checklists",
      "Led technical SEO and Next.js architecture that ranked Domari among top search results in Africa",
      "Built an internal web capacity and QA tracker supporting a 98% data-quality target alongside Python/SQL pipelines and GitHub Actions CI/CD",
      "Mentored 4 university engineering interns (ALU, UR, UNILAK) through architecture reviews and production launches",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Ready to Bloom, Japan (Remote)",
    period: "Sep 2023 – Nov 2025",
    bullets: [
      "Rebuilt the company website and newsletter platform with Next.js SSR and technical SEO, contributing to a 30% increase in sales",
      "Delivered 9 production client applications remotely across a 7-hour timezone gap with Japanese teams",
      "Led data collection, annotation, and cleaning pipelines for a Toyota engagement with structured governance controls",
      "Architected the backend for Okwi and built a multi-restaurant platform, solar Chart.js analytics dashboard, hostel app, and React Native features",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Elite-HYO-Group, Kigali",
    period: "May 2023 – Sep 2023",
    bullets: [
      "Built the Next.js frontend, Node.js REST APIs, and relational schemas for a hospital management platform",
      "Scaled the application to nearly 50 hospitals and 1,000+ active medical and administrative users",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Andela, Kigali",
    period: "Feb 2023 – May 2023",
    bullets: [
      "Built the React 18 and TypeScript web frontend for the Phantom public transport app with role-based dashboards and Google Maps bus simulation",
      "Designed the relational database schema and built the Node.js authentication API for registration, login, and password resets",
    ],
  },
];

export interface ProjectItem {
  category: string;
  title: string;
  description: string;
  stack: string;
  url?: string;
  urlLabel?: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    category: "Full-Stack & Security",
    title: "Multi-Tenant Payment & Real-Time POS Platform",
    description:
      "Production multi-shop platform built for Lajik Tech supporting English and Arabic (RTL) across four user roles. Includes automated shop self-signup, tenant-isolated RBAC, encrypted TOTP 2FA, a tamper-evident SHA-256 double-entry balance system that blocks overdrafts, and live SSE syncing across POS terminals and TV screens.",
    stack: "Next.js, TypeScript, Node.js, PostgreSQL, Redis, SSE, SHA-256, RTL",
    featured: true,
  },
  {
    category: "Frontend & Civic Web",
    title: "Kyoto Smart ID",
    description:
      "Japanese-language web application built at Domari for Kyoto City residents, guiding users step by step through My Number Card procedures and exact office document checklists.",
    stack: "Next.js, React, TypeScript, Tailwind CSS",
  },
  {
    category: "Full-Stack & Applied AI",
    title: "FraudShield AI",
    description:
      "Machine-learning scam detector that scores suspicious messages and summarizes next steps. Built Google OAuth sign-in, protected reporting endpoints, and admin console security under the UNIPOD Meta AI Program.",
    stack: "Next.js, OAuth 2.0, RBAC, ML API",
    url: "https://fraudshield-two.vercel.app",
    urlLabel: "fraudshield-two.vercel.app",
  },
  {
    category: "Full-Stack",
    title: "OpportunitiesPlate",
    description:
      "End-to-end web platform helping people discover career roles, scholarships, and funding opportunities with clean backend APIs and fast search.",
    stack: "Next.js, Node.js, PostgreSQL, REST APIs",
    url: "https://opportunitiesplate.tech",
    urlLabel: "opportunitiesplate.tech",
  },
  {
    category: "Mobile (React Native)",
    title: "Pebla Mobile Payments",
    description:
      "East Africa mobile payment application where I built core customer-facing payment screens and responsive cross-platform flows in React Native.",
    stack: "React Native, TypeScript, REST APIs",
    url: "https://pebla.io",
    urlLabel: "pebla.io",
  },
  {
    category: "Bilingual Web",
    title: "Ikirezi Health Platform",
    description:
      "Bilingual Kinyarwanda and English youth reproductive-health web platform built with Domari for clear, accessible information.",
    stack: "Next.js, TypeScript, Bilingual UI",
    url: "https://ikirezi.tech",
    urlLabel: "ikirezi.tech",
  },
  {
    category: "Machine Learning",
    title: "Inzira Tourism Recommender",
    description:
      "Rwanda travel recommendation app combining traveler preferences with geographic proximity using Random Forest models.",
    stack: "Python, Random Forest, Web App",
    url: "https://inzira-cdr7.onrender.com",
    urlLabel: "inzira-cdr7.onrender.com",
  },
];

export const EDUCATION = [
  {
    degree: "BSc (Honours) Software Engineering, Machine Learning",
    school: "African Leadership University, Kigali",
    period: "Coursework Completed 2026",
    detail:
      "GPA 4.1/5.0, Government of Rwanda Merit Bursary. Focus on software engineering, machine learning, databases, and distributed web systems.",
  },
  {
    degree: "Universal AI Program & Ethical AI for Decisions",
    school: "MIT Open Learning",
    period: "October 2026",
    detail:
      "Applied artificial intelligence foundations and responsible system design.",
  },
  {
    degree: "High School Diploma — Software Programming & Cybersecurity",
    school: "Rwanda Coding Academy, Nyabihu",
    period: "2019 – 2022",
    detail:
      "Intensive training in software programming, embedded systems, robotics, and cybersecurity. Later returned as Lead Facilitator for GIZ / RCA / The Gym Ideation & Prototyping Workshop (2023).",
  },
];

export const CVS = [
  {
    label: "Full-Stack CV (PDF)",
    href: "/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf",
  },
  {
    label: "Frontend CV (PDF)",
    href: "/cv/Elissa_Twizeyimana_CV_Frontend_Engineer.pdf",
  },
  {
    label: "Backend CV (PDF)",
    href: "/cv/Elissa_Twizeyimana_CV_Backend_Engineer.pdf",
  },
];
