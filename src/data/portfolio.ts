export const PERSON = {
  wordmark: "ELISSA",
  name: "Elissa Twizeyimana",
  roleLine: "Full-Stack Software Engineer",
  availability: "Available immediately · Full-Time or Contract (Remote)",
  summary:
    "Full-Stack Software Engineer with 3+ years shipping production systems across Japan and Africa, from SHA-256 hash-chained financial ledgers and Kyoto City's municipal ID portal to a healthcare platform serving nearly 50 hospitals.",
  location: "Kigali, Rwanda (UTC+2 · EU & US East overlap)",
  email: "twizelissa@gmail.com",
  phone: "+250 789 201 073",
  githubUrl: "https://github.com/twizelissa",
  githubLabel: "github.com/twizelissa",
  linkedinUrl: "https://linkedin.com/in/twizelissa",
  linkedinLabel: "linkedin.com/in/twizelissa",
  domariUrl: "https://domarilabs.tech",
};

export const RESUME = {
  label: "Download Resume (PDF)",
  href: "/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf",
};

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: "3+ yrs",
    label: "Production Engineering",
    context: "Remote teams in Japan & Africa",
  },
  {
    value: "5,000",
    label: "Verified Crash-Recovery Runs",
    context: "SHA-256 ledger & real-time POS",
  },
  {
    value: "~50",
    label: "Hospitals Scaled",
    context: "1,000+ active medical staff",
  },
  {
    value: "+30%",
    label: "Sales Lift via SSR & SEO",
    context: "9 shipped Japan client apps",
  },
];

export interface CaseStudy {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  metrics: Array<{ value: string; label: string }>;
  challenge: string;
  architecture: string[];
  outcome: string;
  stack: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fintech-ledger",
    index: "01",
    eyebrow: "Fintech Security & Real-Time Systems · Lajik Tech",
    title: "Multi-Tenant Payment Ledger & Live POS Platform",
    tagline:
      "Tamper-evident double-entry accounting, tenant-isolated RBAC, and zero-polling live display sync across English and Arabic (RTL) interfaces.",
    image: "/images/case-ledger.webp",
    imageAlt:
      "Interlocking slate and brushed metal blocks symbolizing a SHA-256 hash-chained ledger",
    metrics: [
      { value: "5,000", label: "Automated crash-recovery runs" },
      { value: "4 Roles", label: "Self-signup RTL dashboards" },
      { value: "SHA-256", label: "Hash-chained double-entry" },
    ],
    challenge:
      "Shops needed instant self-onboarding across 4 user roles in both English and Arabic (RTL), ironclad prevention of overdrafts and duplicate payouts, and live synchronization between POS terminals and public TV screens.",
    architecture: [
      "Engineered a SHA-256 hash-chained double-entry ledger and float-transfer engine blocking overdrafts and duplicate payouts at the database boundary.",
      "Implemented tenant-isolated RBAC, encrypted TOTP multi-factor authentication, Argon2id hashing, and Redis-backed JWT sessions.",
      "Built Server-Sent Events (SSE) live streaming for real-time POS-to-TV state sync alongside cryptographically verifiable simulation engines with automatic mid-round crash recovery.",
    ],
    outcome:
      "Eliminated manual shop onboarding completely and validated system determinism and mid-round recovery across 5,000 automated test runs.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "SSE",
      "SHA-256",
      "Argon2id",
      "TOTP MFA",
      "RTL",
    ],
  },
  {
    id: "kyoto-japan",
    index: "02",
    eyebrow: "International Civic & Enterprise Web · Japan Remote",
    title: "Kyoto Smart ID & 9 Production Japan Client Launches",
    tagline:
      "Shipping Japanese-language municipal software, high-converting Next.js SSR web platforms, and Toyota data pipelines across a 7-hour timezone gap.",
    image: "/images/case-kyoto.webp",
    imageAlt:
      "Minimalist Japanese concrete pavilion reflecting Kyoto civic web architecture",
    metrics: [
      { value: "+30%", label: "Sales lift via Next.js SEO" },
      { value: "9 Apps", label: "Shipped remotely to Japan" },
      { value: "7-Hr Gap", label: "Async cross-border delivery" },
    ],
    challenge:
      "Japanese municipal and commercial clients required precision UI localization, fast server-rendered SEO performance, and dependable autonomous execution across a 7-hour timezone difference.",
    architecture: [
      "Built Kyoto Smart ID in Next.js, React, TypeScript, and Tailwind CSS to guide Kyoto City residents step-by-step through My Number Card workflows and exact office checklists.",
      "Rebuilt Ready to Bloom's web and newsletter platform with Next.js SSR and structured technical SEO, lifting sales by 30%.",
      "Delivered a multi-restaurant platform serving thousands of customers, a Chart.js solar analytics dashboard, Okwi's backend architecture, and Toyota data cleaning and governance pipelines.",
    ],
    outcome:
      "Sustained 2+ years of direct client trust with Japanese engineering and business stakeholders, shipping 9 production systems on schedule.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Python",
      "SQL",
      "Chart.js",
      "SSR / SEO",
    ],
  },
  {
    id: "healthcare-scale",
    index: "03",
    eyebrow: "Healthcare Infrastructure · Elite-HYO-Group",
    title: "Multi-Hospital Web Platform at National Scale",
    tagline:
      "Responsive clinical and administrative web interfaces paired with maintainable Node.js REST APIs and relational schemas.",
    image: "/images/case-healthcare.webp",
    imageAlt:
      "Precision geometric grid representing a network of nearly 50 connected hospitals",
    metrics: [
      { value: "~50", label: "Hospitals onboarded" },
      { value: "1,000+", label: "Active daily users" },
      { value: "End-to-End", label: "Next.js + Node.js + SQL" },
    ],
    challenge:
      "Medical and administrative teams across dozens of facilities needed a fast, dependable browser interface that turned complex hospital workflows into clean, low-friction daily tools.",
    architecture: [
      "Translated product mockups into reusable, responsive Next.js components optimized for real-world hospital networks.",
      "Designed relational database schemas and integrated Node.js REST API endpoints with clear validation contracts.",
      "Collaborated closely with product stakeholders to keep schemas and UI modules maintainable as facility onboarding scaled.",
    ],
    outcome:
      "Scaled smoothly to nearly 50 hospitals and over 1,000 active medical and administrative users.",
    stack: ["Next.js", "React", "Node.js", "REST APIs", "PostgreSQL", "Responsive UI"],
  },
];

export type ProjectFilter = "All" | "Full-Stack" | "AI & Data" | "Frontend & Mobile";

export interface ProjectItem {
  category: Exclude<ProjectFilter, "All">;
  tag: string;
  title: string;
  description: string;
  highlight: string;
  stack: string[];
  url?: string;
  urlLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    category: "Full-Stack",
    tag: "Live Platform",
    title: "OpportunitiesPlate",
    description:
      "End-to-end discovery platform connecting talent across Rwanda and Africa with verified remote jobs, internships, scholarships, grants, and Kigali networking events.",
    highlight: "Automated multi-source ingestion + Supabase RLS + scam-risk filtering",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "REST APIs"],
    url: "https://opportunitiesplate.tech",
    urlLabel: "opportunitiesplate.tech",
  },
  {
    category: "AI & Data",
    tag: "UNIPOD Meta AI",
    title: "FraudShield AI",
    description:
      "Machine-learning scam detector that scores suspicious messages, surfaces related fraud patterns, and summarizes safe next steps for users.",
    highlight: "Owned Google OAuth, protected reporting endpoints & admin access control",
    stack: ["Next.js", "OAuth 2.0", "RBAC", "ML Scoring API"],
    url: "https://fraudshield-two.vercel.app",
    urlLabel: "fraudshield-two.vercel.app",
  },
  {
    category: "Frontend & Mobile",
    tag: "Bilingual Web",
    title: "Ikirezi Health Platform",
    description:
      "Bilingual Kinyarwanda and English reproductive-health web platform built with Domari to deliver clear, accessible youth guidance.",
    highlight: "Bilingual UX architecture + product strategy advisory",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Bilingual UI"],
    url: "https://ikirezi.tech",
    urlLabel: "ikirezi.tech",
  },
  {
    category: "AI & Data",
    tag: "Applied ML",
    title: "Inzira Tourism Recommender",
    description:
      "Machine-learning Rwanda travel recommender combining user preference filtering with geographic proximity scoring via Random Forest models.",
    highlight: "Content-based filtering + geospatial proximity ranking",
    stack: ["Python", "Random Forest", "Geospatial Data", "Web App"],
    url: "https://inzira-cdr7.onrender.com",
    urlLabel: "inzira-cdr7.onrender.com",
  },
  {
    category: "Frontend & Mobile",
    tag: "Mobile FinTech",
    title: "Pebla Mobile Payments",
    description:
      "East Africa mobile payment application where I engineered customer-facing payment screens and responsive cross-platform flows.",
    highlight: "Production React Native mobile interfaces",
    stack: ["React Native", "TypeScript", "REST APIs"],
    url: "https://pebla.io",
    urlLabel: "pebla.io",
  },
  {
    category: "Frontend & Mobile",
    tag: "AI & Productivity",
    title: "Mfasha & GothSpace",
    description:
      "AI idea-feedback simulator modeling audience reactions prior to launch (Mfasha) and frontend contributor for a focus/productivity platform (GothSpace).",
    highlight: "Interactive prompt-driven UI & focus workflows",
    stack: ["React", "Next.js", "TypeScript", "LLM APIs"],
    url: "https://mfasha.tech",
    urlLabel: "mfasha.tech",
  },
];

export type RoleTrackId = "fullstack" | "frontend" | "backend";

export interface RoleTrack {
  id: RoleTrackId;
  label: string;
  pitch: string;
  coreSkills: string[];
  secondarySkills: string[];
}

export const ROLE_TRACKS: RoleTrack[] = [
  {
    id: "fullstack",
    label: "Full-Stack",
    pitch:
      "End-to-end ownership from responsive Next.js interfaces and SSR/SEO down to multi-tenant Node.js APIs, PostgreSQL schemas, Redis sessions, and CI/CD.",
    coreSkills: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Supabase",
      "RBAC & TOTP MFA",
      "SHA-256 & Argon2id",
      "SSE Live Streaming",
      "GitHub Actions CI/CD",
    ],
    secondarySkills: [
      "Python",
      "React Native",
      "Tailwind CSS",
      "Docker",
      "Linux",
      "MongoDB",
      "Technical SEO",
      "LLM Integration",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Mobile",
    pitch:
      "Fast, accessible React, Next.js, and React Native interfaces, including English/Arabic (RTL) multi-role dashboards, Figma-to-code systems, and +30% SEO lift.",
    coreSkills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "React Native",
      "English / Arabic RTL",
      "Server-Side Rendering",
      "Technical SEO",
      "Redux Toolkit",
      "Material UI",
      "Chart.js",
    ],
    secondarySkills: [
      "Vite",
      "SSE Real-Time UI",
      "Figma to Code",
      "Node.js",
      "REST APIs",
      "OAuth 2.0 / JWT",
      "Vercel",
      "Unit Testing",
    ],
  },
  {
    id: "backend",
    label: "Backend & Security",
    pitch:
      "Multi-tenant backends, tamper-evident SHA-256 financial ledgers, Redis/Argon2id/TOTP MFA security, SSE real-time pipelines, and governed Python/SQL data workflows.",
    coreSkills: [
      "Node.js",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "Redis",
      "REST APIs",
      "Server-Sent Events",
      "Tenant-Isolated RBAC",
      "Encrypted TOTP MFA",
      "Argon2id & JWT",
      "SHA-256 Ledgers",
      "SQL / Data Pipelines",
    ],
    secondarySkills: [
      "Java / Spring Boot",
      "MongoDB",
      "Supabase",
      "Docker",
      "Linux & Bash",
      "GitHub Actions CI/CD",
      "Crash Recovery Testing",
      "Data Governance",
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  impactBadge: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Lajik Tech",
    location: "Kigali, Rwanda",
    period: "Sep 2026 – Dec 2026",
    impactBadge: "5,000 crash-recovery runs",
    bullets: [
      "Built a multi-tenant backend and English/Arabic (RTL) web platform with automated self-signup across 4 role dashboards, eliminating manual shop onboarding.",
      "Secured access with tenant-isolated RBAC, encrypted TOTP 2FA, Argon2id password hashing, and Redis-backed JWT sessions.",
      "Engineered a SHA-256 hash-chained double-entry financial ledger blocking overdrafts and preventing duplicate payouts.",
      "Implemented Server-Sent Events (SSE) live streaming syncing POS terminals and TV displays with automatic mid-round crash recovery.",
    ],
  },
  {
    role: "Founding Software Engineer",
    company: "Domari Ltd",
    location: "Kigali, Rwanda",
    period: "Nov 2025 – Present",
    impactBadge: "98% QA bar · 4 interns mentored",
    bullets: [
      "Built Kyoto Smart ID, a Japanese-language municipal portal guiding Kyoto City residents through My Number Card workflows in Next.js, React, and TypeScript.",
      "Led Next.js architecture and technical SEO ranking Domari among top search results in Africa, plus GitHub Actions CI/CD and Python/SQL pipelines.",
      "Built an internal web capacity and QA tracker catching quality defects early against a 98% accuracy standard.",
      "Mentored 4 university engineering interns (ALU, UR, UNILAK) through architecture reviews and production launches.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Ready to Bloom",
    location: "Japan (Remote)",
    period: "Sep 2023 – Nov 2025",
    impactBadge: "+30% sales · 9 Japan apps",
    bullets: [
      "Rebuilt the company website and newsletter platform with Next.js SSR and technical SEO, contributing to a 30% increase in sales.",
      "Delivered 9 production client projects remotely across a 7-hour timezone gap with Japanese teams, including a multi-restaurant platform serving thousands of customers.",
      "Led data collection, annotation, and cleaning pipelines for a Toyota client engagement with structured data-governance controls.",
      "Designed backend architecture for Okwi and built a solar Chart.js analytics dashboard, hostel platform, and React Native features.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Elite-HYO-Group",
    location: "Kigali, Rwanda",
    period: "May 2023 – Sep 2023",
    impactBadge: "~50 hospitals · 1,000+ users",
    bullets: [
      "Built the responsive Next.js frontend, Node.js REST APIs, and relational database schemas for a hospital management platform scaled to nearly 50 hospitals and 1,000+ active users.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Andela",
    location: "Kigali, Rwanda",
    period: "Feb 2023 – May 2023",
    impactBadge: "Phantom Transit Platform",
    bullets: [
      "Built the React 18, TypeScript, Redux Toolkit, and Material UI frontend for the Phantom public transport app with role-based dashboards and Google Maps bus simulation, plus the Node.js auth API.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "BSc (Honours) Software Engineering, Machine Learning",
    school: "African Leadership University (ALU), Kigali",
    period: "Coursework Completed 2026",
    detail: "GPA 4.1 / 5.0 · Government of Rwanda Merit Bursary.",
  },
  {
    degree: "Universal AI Program & Ethical AI for Decisions",
    school: "MIT Open Learning",
    period: "October 2026",
    detail:
      "Completed alongside selection into the UNIPOD Meta AI Training Program (2026) and Global Mentorship Initiative (2026).",
  },
  {
    degree: "Lead Facilitator & Organizer, Ideation & Prototyping Workshop",
    school: "GIZ, Rwanda Coding Academy & The Gym (CODE University)",
    period: "Jul – Aug 2023",
    detail:
      "Guided student cohorts through structured ideation and rapid prototyping; awarded a Certificate of Appreciation.",
  },
];
