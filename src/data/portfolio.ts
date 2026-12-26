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
    "From idea to product, with nearly 6 years of experience building software products.",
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
  id: string;
  title: string;
  category: string;
  period: string;
  description: string;
  overview: string;
  highlights: string[];
  impact: string;
  stack: string;
  url?: string;
  urlLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "opportunitiesplate",
    title: "OpportunitiesPlate",
    category: "Full-Stack",
    period: "2025 to Present",
    description:
      "Live platform helping people in Rwanda and globally discover verified jobs, internships, scholarships, and funding with structured search.",
    overview:
      "Built an end-to-end discovery platform so applicants do not have to chase scattered links across social groups for legitimate Rwanda-based and remote global opportunities.",
    highlights: [
      "Architected a Next.js and PostgreSQL web platform with structured category, deadline, and location filtering.",
      "Separated automated opportunity ingestion and deduplication from the public read path so search stays fast and listings stay fresh.",
      "Built clean REST APIs and Supabase persistence supporting verified jobs, internships, scholarships, and funding calls.",
    ],
    impact:
      "Live in production at opportunitiesplate.tech, centralizing verified local and remote opportunities in one fast interface.",
    stack: "Next.js, TypeScript, Node.js, PostgreSQL, Supabase",
    url: "https://opportunitiesplate.tech",
    urlLabel: "opportunitiesplate.tech",
  },
  {
    id: "fraudshield",
    title: "FraudShield AI",
    category: "AI & Security",
    period: "2025",
    description:
      "Machine-learning scam detector built under the UNIPOD Meta AI Program with Google OAuth, protected reporting endpoints, and admin security.",
    overview:
      "Designed to protect everyday mobile and web users from phishing and scam messages by scoring suspicious content in real time and guiding safe next steps.",
    highlights: [
      "Integrated a machine-learning classification API that evaluates message risk and generates clear action summaries.",
      "Implemented Google OAuth 2.0 authentication, role-based access control (RBAC), and protected scam-reporting endpoints.",
      "Built a secured admin console for moderating flagged reports and reviewing model predictions.",
    ],
    impact:
      "Shipped live under the UNIPOD Meta AI Program with end-to-end authentication and protected reporting workflows.",
    stack: "Next.js, TypeScript, OAuth 2.0, RBAC, ML API",
    url: "https://fraudshield-two.vercel.app",
    urlLabel: "fraudshield-two.vercel.app",
  },
  {
    id: "ikirezi",
    title: "Ikirezi Health Platform",
    category: "Bilingual Web",
    period: "2025",
    description:
      "Bilingual Kinyarwanda and English youth reproductive-health web platform built with Domari for clear, mobile-first access.",
    overview:
      "Created a private, trustworthy web platform giving young people accessible reproductive-health education in both Kinyarwanda and English.",
    highlights: [
      "Engineered clean bilingual Kinyarwanda and English content switching with consistent reading hierarchy.",
      "Optimized layout, typography, and asset weights for fast loading on low-bandwidth mobile connections.",
      "Built structured navigation so readers can reach accurate guidance without clutter or friction.",
    ],
    impact:
      "Live at ikirezi.tech, delivering mobile-first bilingual health information with fast page loads.",
    stack: "Next.js, TypeScript, Tailwind CSS, Bilingual UI",
    url: "https://ikirezi.tech",
    urlLabel: "ikirezi.tech",
  },
  {
    id: "domari-zeus",
    title: "Domari & Zeus",
    category: "Enterprise & Internal Ops",
    period: "2025 to Present",
    description:
      "Domari’s public platform paired with Zeus, its internal management app for projects, clients, teams, internships, and encrypted vaults.",
    overview:
      "Built both the public Domari web presence (domarilabs.tech) and Zeus, a full-featured internal operations platform used to manage projects, client engagements, staff/alumni directories, governance documents, and university internship pipelines.",
    highlights: [
      "Built Zeus on Next.js App Router, TypeScript, Supabase PostgreSQL, and Chart.js with offline-resilient caching and full audit trails across projects, clients, employees, and documents.",
      "Implemented invite-only domain authentication with PBKDF2-SHA256 hashing (310,000 iterations), anti-brute-force lockouts, and a Web Crypto AES-GCM 256-bit credentials vault.",
      "Led Next.js technical SEO and architecture on domarilabs.tech alongside internal QA tracking supporting a 98% data-quality bar.",
    ],
    impact:
      "Centralized Domari’s internal delivery operations and helped rank domarilabs.tech strongly across African search results.",
    stack: "Next.js, TypeScript, Supabase, PostgreSQL, Chart.js, AES-GCM, CI/CD",
    url: "https://domarilabs.tech",
    urlLabel: "domarilabs.tech",
  },
  {
    id: "kyoto-smart-id",
    title: "Kyoto Smart ID",
    category: "Civic Web (Japan)",
    period: "2025 to 2026",
    description:
      "Japanese-language web app for Kyoto City residents turning complex My Number Card rules into step-by-step office checklists.",
    overview:
      "Developed at Domari for a Japanese partner to eliminate confusion around Kyoto City’s My Number Card applications and renewals.",
    highlights: [
      "Modeled municipal eligibility rules as a deterministic typed step-by-step flow rather than dense static FAQ pages.",
      "Generated exact office document checklists tailored to each resident’s situation in Japanese.",
      "Delivered reliably across a 7-hour Kigali to Japan timezone difference with strict review and QA standards.",
    ],
    impact:
      "Shipped production civic guidance flows helping Kyoto residents arrive at municipal offices with the right paperwork.",
    stack: "Next.js, React, TypeScript, Tailwind CSS",
  },
  {
    id: "lajik-pos",
    title: "Multi-Tenant Payment & POS Platform",
    category: "Backend & Fintech",
    period: "Sep 2026 to Dec 2026",
    description:
      "English and Arabic (RTL) multi-shop POS system with tenant-isolated RBAC, encrypted TOTP 2FA, live SSE syncing, and a SHA-256 ledger.",
    overview:
      "Architected a multi-tenant hospitality and retail platform for Lajik Tech supporting instant shop self-signup, real-time order screens, and tamper-evident financial accounting.",
    highlights: [
      "Replaced mutable balance columns with an append-only SHA-256 hash-chained double-entry ledger inside PostgreSQL transactions to prevent overdrafts and duplicate payouts.",
      "Secured access with tenant-isolated RBAC, Argon2id password hashing, encrypted TOTP 2FA, and Redis-backed JWT sessions.",
      "Built four localized English/Arabic (RTL) role dashboards powered by live Server-Sent Events (SSE) syncing across POS terminals and kitchen TVs.",
    ],
    impact:
      "Verified zero balance corruption and reliable crash recovery across 5,000 automated failure-injection test runs.",
    stack: "Next.js, Node.js, PostgreSQL, Redis, SSE, Argon2id, SHA-256, RTL",
  },
  {
    id: "inzira",
    title: "Inzira Tourism Recommender",
    category: "Machine Learning",
    period: "2025",
    description:
      "Rwanda travel recommendation app matching traveler preferences with geographic proximity using Random Forest models.",
    overview:
      "ALU machine-learning capstone designed to recommend tailored Rwanda travel destinations by balancing personal interests with real geographic proximity.",
    highlights: [
      "Engineered features combining traveler activity preferences, regional metadata, and distance scoring.",
      "Trained and evaluated Random Forest classification and ranking models in Python with scikit-learn and Pandas.",
      "Deployed the end-to-end model behind a clean public web interface accessible directly in the browser.",
    ],
    impact:
      "Live at inzira-cdr7.onrender.com, demonstrating full ML model building from dataset preparation to deployed web product.",
    stack: "Python, Random Forest, scikit-learn, Pandas, Web App",
    url: "https://inzira-cdr7.onrender.com",
    urlLabel: "inzira-cdr7.onrender.com",
  },
  {
    id: "pebla",
    title: "Pebla Mobile Payments",
    category: "Mobile",
    period: "2024",
    description:
      "East Africa mobile payment app where I built core customer-facing payment screens and responsive flows in React Native.",
    overview:
      "Contributed to East Africa’s mobile payments experience by building fast, dependable customer payment flows for everyday smartphone users.",
    highlights: [
      "Built core customer-facing transfer, confirmation, and account screens in React Native and TypeScript.",
      "Integrated production REST payment APIs with clear loading, error, and confirmation states.",
      "Tuned responsive layouts across common Android and iOS screen sizes.",
    ],
    impact:
      "Shipped production mobile payment screens live on pebla.io.",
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
      "Built Zeus (internal ops, capacity, QA, and encrypted vault platform) and shipped Kyoto Smart ID for a Japan municipal partner while holding a 98% QA bar.",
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
