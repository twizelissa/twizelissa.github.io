export const PERSON = {
  name: "Elissa Twizeyimana",
  wordmark: "ELISSA",
  location: "Kigali, Rwanda",
  email: "twizelissa@gmail.com",
  phone: "+250 789 201 073",
  githubUrl: "https://github.com/twizelissa",
  githubLabel: "github.com/twizelissa",
  linkedinUrl: "https://linkedin.com/in/twizelissa",
  linkedinLabel: "linkedin.com/in/twizelissa",
  domariUrl: "https://domarilabs.tech",
  domariLabel: "domarilabs.tech",
  subtitle:
    "From idea to product, with nearly 6 years of experience building software.",
} as const;

export const RESUME = {
  label: "Download CV (PDF)",
  shortLabel: "CV (PDF)",
  href: "/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf",
} as const;

export const PORTRAIT_TAGS = [
  { position: "tl", text: "Open to remote" },
  { position: "tr", text: "UTC+2 (Kigali)" },
  { position: "bl", text: "Available immediately" },
  { position: "br", text: "Full-Stack, Frontend & Backend" },
] as const;

export const SERVICES: string[] = [
  "Application Development",
  "SaaS Development",
  "Web Development",
  "Database Development",
  "Web Design",
  "Cloud Management",
  "Mobile Application Development",
  "Software Testing",
  "Android Development",
  "Backup & Recovery Systems",
];

export interface TechRow {
  group: string;
  items: string;
}

export const TECHNOLOGY_GROUPS: TechRow[] = [
  {
    group: "Frontend & Mobile",
    items: "TypeScript, Next.js, React, Flutter, React Native",
  },
  {
    group: "Backend & Data",
    items: "Node.js, PostgreSQL, Redis, Python",
  },
  {
    group: "Machine Learning",
    items: "Random Forest, scikit-learn, Pandas, Model Building",
  },
  {
    group: "Infrastructure",
    items: "Docker, CI/CD, Linux Systems",
  },
];

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  stack: string;
  url?: string;
  urlLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "OpportunitiesPlate",
    category: "Full-Stack",
    description:
      "Live platform helping people in Rwanda and globally discover verified jobs, internships, scholarships, and funding with structured search and clean backend APIs.",
    stack: "Next.js, TypeScript, Node.js, PostgreSQL",
    url: "https://opportunitiesplate.tech",
    urlLabel: "opportunitiesplate.tech",
  },
  {
    title: "FraudShield AI",
    category: "AI & Security",
    description:
      "Machine-learning scam detector built under the UNIPOD Meta AI Program with Google OAuth sign-in, protected reporting endpoints, and role-gated admin controls.",
    stack: "Next.js, OAuth 2.0, RBAC, ML API",
    url: "https://fraudshield-two.vercel.app",
    urlLabel: "fraudshield-two.vercel.app",
  },
  {
    title: "Ikirezi Health Platform",
    category: "Bilingual Web",
    description:
      "Bilingual Kinyarwanda and English youth reproductive-health web platform built with Domari for clear, mobile-first access.",
    stack: "Next.js, TypeScript, Bilingual UI",
    url: "https://ikirezi.tech",
    urlLabel: "ikirezi.tech",
  },
  {
    title: "Kyoto Smart ID",
    category: "Civic Web (Japan)",
    description:
      "Japanese-language web app for Kyoto City residents turning complex My Number Card rules into step-by-step office document checklists.",
    stack: "Next.js, React, TypeScript, Tailwind CSS",
  },
  {
    title: "Multi-Tenant Payment & POS Platform",
    category: "Backend & Fintech",
    description:
      "English and Arabic (RTL) multi-shop POS system with tenant-isolated RBAC, encrypted TOTP 2FA, live SSE syncing, and a SHA-256 double-entry ledger verified across 5,000 crash-recovery runs.",
    stack: "Next.js, Node.js, PostgreSQL, Redis, SSE, SHA-256",
  },
  {
    title: "Inzira Tourism Recommender",
    category: "Machine Learning",
    description:
      "Rwanda travel recommendation app matching traveler preferences with geographic proximity using Random Forest models.",
    stack: "Python, Random Forest, scikit-learn",
    url: "https://inzira-cdr7.onrender.com",
    urlLabel: "inzira-cdr7.onrender.com",
  },
  {
    title: "Pebla Mobile Payments",
    category: "Mobile",
    description:
      "East Africa mobile payment app where I built core customer-facing payment screens and responsive flows in React Native.",
    stack: "React Native, TypeScript, REST APIs",
    url: "https://pebla.io",
    urlLabel: "pebla.io",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Lajik Tech, Kigali",
    period: "Sep 2026 to Dec 2026",
    highlights: [
      "Architected a multi-tenant backend and 4 English/Arabic (RTL) role dashboards with automated shop self-signup.",
      "Implemented Argon2id hashing, encrypted TOTP 2FA, Redis-backed JWT sessions, live SSE syncing, and a tamper-evident SHA-256 double-entry ledger tested across 5,000 crash-recovery runs.",
    ],
  },
  {
    role: "Founding Software Engineer",
    company: "Domari Ltd, Kigali",
    period: "Nov 2025 to Present",
    highlights: [
      "Shipped Kyoto Smart ID for a Japan municipal partner alongside an internal capacity and QA tracker maintaining a 98% QA bar.",
      "Led Next.js technical SEO ranking Domari across Africa, built Python/SQL pipelines and GitHub Actions CI/CD, and mentored 4 university interns (ALU, UR, UNILAK).",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Ready to Bloom, Japan (Remote)",
    period: "Sep 2023 to Nov 2025",
    highlights: [
      "Rebuilt the company site and newsletter with Next.js SSR and technical SEO (+30% sales lift) and shipped 9 client apps remotely across a 7-hour timezone gap.",
      "Led governed data pipelines for a Toyota engagement, built Okwi’s backend, a solar Chart.js dashboard, and React Native features.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Elite-HYO-Group, Kigali",
    period: "May 2023 to Sep 2023",
    highlights: [
      "Built the Next.js frontend, Node.js REST APIs, and PostgreSQL schemas for a clinical platform scaled to nearly 50 hospitals and 1,000+ active users.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Andela, Kigali",
    period: "Feb 2023 to May 2023",
    highlights: [
      "Built React 18/TypeScript role dashboards, Google Maps bus tracking, and the Node.js authentication API for the Phantom public transport app.",
    ],
  },
];

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  detail: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "BSc (Honours) Software Engineering, Machine Learning",
    school: "African Leadership University, Kigali",
    period: "Coursework Completed 2026",
    detail: "GPA 4.1 / 5.0, Government of Rwanda Merit Bursary.",
  },
  {
    degree: "Universal AI Program & Ethical AI for Decisions",
    school: "MIT Open Learning",
    period: "Oct 2026",
    detail: "Applied artificial intelligence foundations and responsible design.",
  },
  {
    degree: "High School Diploma, Software Programming & Cybersecurity",
    school: "Rwanda Coding Academy, Nyabihu",
    period: "2019 to 2022",
    detail:
      "Software programming, embedded systems, and cybersecurity. Returned in 2023 as Lead Facilitator for GIZ / RCA / The Gym Prototyping Workshop.",
  },
];
