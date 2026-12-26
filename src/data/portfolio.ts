export const PERSON = {
  name: "Elissa Twizeyimana",
  wordmark: "ELISSA",
  role: "Full-Stack Software Engineer",
  location: "Kigali, Rwanda",
  email: "twizelissa@gmail.com",
  phone: "+250 789 201 073",
  githubUrl: "https://github.com/twizelissa",
  githubLabel: "github.com/twizelissa",
  linkedinUrl: "https://linkedin.com/in/twizelissa",
  linkedinLabel: "linkedin.com/in/twizelissa",
  domariUrl: "https://domarilabs.tech",
  domariLabel: "domarilabs.tech",
  heroPitch:
    "Based in Kigali and founding engineer at Domari. Over 3+ years working with teams in Japan and Africa, I have shipped Kyoto City’s resident ID portal, a clinical platform serving nearly 50 hospitals, a tamper-evident multi-tenant payment backend, and 9 production client web apps.",
  availabilityLine:
    "Available immediately for full-time remote or long-term contract roles (Full-Stack, Backend, or Frontend) across US, European, and Asian timezones.",
} as const;

export const RESUME = {
  label: "Download CV (PDF)",
  shortLabel: "CV (PDF)",
  href: "/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf",
} as const;

export const HERO_STACK: string[] = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "PostgreSQL",
  "Python",
  "Redis",
  "React Native",
  "Docker",
  "GitHub Actions",
];

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: "~50 hospitals",
    label: "1,000+ active users",
    detail: "Next.js and Node.js clinical platform scaled at Elite-HYO-Group",
  },
  {
    value: "+30% sales",
    label: "Measured revenue lift",
    detail: "Next.js SSR and technical SEO across 9 remote Japan client apps",
  },
  {
    value: "4 dashboards",
    label: "English & Arabic (RTL)",
    detail: "Multi-tenant POS, SHA-256 ledger, and live SSE at Lajik Tech",
  },
  {
    value: "98% QA bar",
    label: "Cross-timezone delivery",
    detail: "Kyoto Smart ID portal and QA tooling at Domari with 4 mentored interns",
  },
];

export interface CaseStudy {
  id: string;
  tabLabel: string;
  organization: string;
  period: string;
  title: string;
  role: string;
  headlineResult: string;
  image?: string;
  imageAlt?: string;
  problem: string;
  whatIBuilt: string;
  hardDecision: string;
  result: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ledger",
    tabLabel: "Payment & POS Backend",
    organization: "Lajik Tech",
    period: "Sep 2026 to Dec 2026",
    title: "Multi-tenant payment ledger and bilingual real-time POS",
    role: "Lead Full-Stack Software Engineer (Contract)",
    headlineResult:
      "4 English/Arabic (RTL) role dashboards live, with zero balance corruption across 5,000 automated crash-recovery runs.",
    image: "/images/case-ledger.webp",
    imageAlt:
      "Interlocking dark stone and brushed steel blocks pinned by a single cobalt fastener, representing a hash-chained double-entry financial ledger",
    problem:
      "Multi-branch hospitality operators needed instant shop onboarding, real-time POS-to-kitchen screen updates, and strict financial accounting across English and Arabic (RTL) without overdrafts or silent balance drift if a server dropped mid-checkout.",
    whatIBuilt:
      "Built the multi-tenant Node.js and PostgreSQL backend alongside four localized Next.js dashboards. Implemented tenant-isolated RBAC, Argon2id password hashing, encrypted TOTP 2FA, Redis-backed JWT sessions, a SHA-256 hash-chained double-entry ledger, and Server-Sent Events (SSE) for live POS and TV syncing.",
    hardDecision:
      "Replaced mutable account-balance columns with an append-only SHA-256 hash-chained double-entry ledger inside serializable PostgreSQL transactions. It required stricter write orchestration up front, but made duplicate payouts and overdrafts structurally impossible and let us prove integrity automatically.",
    result:
      "Delivered all four bilingual role dashboards and verified crash recovery and balance consistency across 5,000 automated failure-injection test runs.",
    stack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "SSE",
      "Argon2id",
      "TOTP 2FA",
      "SHA-256",
      "Arabic RTL",
    ],
  },
  {
    id: "kyoto",
    tabLabel: "Kyoto Smart ID Portal",
    organization: "Domari Ltd (Japan Partner)",
    period: "Nov 2025 to Present",
    title: "Japanese municipal resident portal for Kyoto City",
    role: "Founding Software Engineer",
    headlineResult:
      "Shipped Kyoto City’s My Number Card workflow and sustained a 98% QA bar across a 7-hour timezone gap.",
    image: "/images/case-kyoto.webp",
    imageAlt:
      "Architectural concrete courtyard framing a single cobalt structural beam, representing municipal infrastructure for Kyoto City",
    problem:
      "Kyoto City residents faced confusing municipal documentation for My Number Card procedures, leading to incomplete paperwork at city offices. Our team also had to coordinate releases reliably between Kigali and Japan across a 7-hour timezone difference.",
    whatIBuilt:
      "Engineered Kyoto Smart ID in Next.js, React, and TypeScript to guide Japanese residents step by step to exact office checklists. Paired delivery with an internal web capacity and QA tracker, Python/SQL pipelines, technical SEO, and GitHub Actions CI/CD.",
    hardDecision:
      "Modeled municipal eligibility rules as a deterministic step-by-step decision flow in typed configuration rather than static FAQ pages. Residents see only the exact documents they need, and Japanese partners can review and update legal wording without touching UI logic.",
    result:
      "Shipped production civic flows with a 98% internal QA standard, ranked Domari strongly in African technical search results, and mentored 4 university interns (ALU, UR, UNILAK) through production launches.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "SQL",
      "GitHub Actions",
      "Technical SEO",
    ],
    liveUrl: "https://domarilabs.tech",
    liveLabel: "domarilabs.tech",
  },
  {
    id: "healthcare",
    tabLabel: "Hospital Platform",
    organization: "Elite-HYO-Group",
    period: "May 2023 to Sep 2023",
    title: "Clinical management platform scaled to nearly 50 hospitals",
    role: "Full-Stack Developer",
    headlineResult:
      "Scaled to nearly 50 regional hospitals supporting more than 1,000 active clinicians and administrative staff.",
    image: "/images/case-healthcare.webp",
    imageAlt:
      "Modular steel and frosted-glass grid with one cobalt junction, representing connected regional hospital operations",
    problem:
      "Regional hospitals needed a unified browser-based platform for daily clinical and administrative workflows that remained fast and dependable across inconsistent facility internet connections.",
    whatIBuilt:
      "Built the Next.js frontend interfaces, Node.js REST APIs, and relational PostgreSQL database schemas powering patient records, role-scoped clinical dashboards, and facility administration.",
    hardDecision:
      "Normalized core clinical tables and kept REST responses strictly paginated and lean instead of shipping broad client-side payloads. That kept page loads predictable on slow clinic networks while preventing cross-facility data leaks as hospital onboarding grew.",
    result:
      "Successfully scaled production rollout across nearly 50 hospitals and over 1,000 active daily users without re-architecting the core API.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "RBAC",
    ],
  },
  {
    id: "opportunitiesplate",
    tabLabel: "OpportunitiesPlate",
    organization: "Independent Product",
    period: "2025 to Present",
    title: "Live jobs, scholarships, and funding platform for Rwanda & remote",
    role: "Creator & Full-Stack Engineer",
    headlineResult:
      "Live end-to-end discovery platform with structured Postgres search and automated multi-source ingestion.",
    problem:
      "Students and engineers in Rwanda spend hours hunting across scattered WhatsApp groups and broken portals for legitimate remote jobs, internships, scholarships, and funding opportunities.",
    whatIBuilt:
      "Designed and shipped the full-stack Next.js and PostgreSQL web app at opportunitiesplate.tech, including structured category filtering, deadline tracking, clean REST endpoints, and automated ingestion pipelines.",
    hardDecision:
      "Decoupled background ingestion and deduplication from the public read path using structured Postgres records rather than live proxy scraping. Search stays instant for visitors and expired or duplicate postings are filtered out before publishing.",
    result:
      "Launched live at opportunitiesplate.tech, giving applicants one fast, verified place to browse Rwanda and remote global opportunities.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "REST APIs",
    ],
    liveUrl: "https://opportunitiesplate.tech",
    liveLabel: "opportunitiesplate.tech",
  },
];

export type ProjectFilter = "All" | "Full-Stack" | "AI & Data" | "Frontend & Mobile";

export interface ProjectItem {
  title: string;
  category: Exclude<ProjectFilter, "All">;
  period: string;
  tagline: string;
  description: string;
  impact: string;
  stack: string[];
  url?: string;
  urlLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "OpportunitiesPlate",
    category: "Full-Stack",
    period: "2025 to Present",
    tagline: "Live career, scholarship, and funding discovery platform",
    description:
      "End-to-end web platform helping people across Rwanda and globally discover verified jobs, internships, scholarships, and funding opportunities with fast search and clean backend APIs.",
    impact: "Live platform with structured Postgres persistence and deadline-aware filtering",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST APIs"],
    url: "https://opportunitiesplate.tech",
    urlLabel: "opportunitiesplate.tech",
  },
  {
    title: "FraudShield AI",
    category: "AI & Data",
    period: "2025",
    tagline: "Machine-learning scam detector built under the UNIPOD Meta AI Program",
    description:
      "Scores suspicious messages with a machine learning API and explains concrete next steps. Engineered Google OAuth sign-in, protected reporting endpoints, and role-gated admin console security.",
    impact: "Real-time scam risk scoring with secured OAuth 2.0 and RBAC reporting flows",
    stack: ["Next.js", "TypeScript", "OAuth 2.0", "RBAC", "ML API"],
    url: "https://fraudshield-two.vercel.app",
    urlLabel: "fraudshield-two.vercel.app",
  },
  {
    title: "Ikirezi Health Platform",
    category: "Frontend & Mobile",
    period: "2025",
    tagline: "Bilingual Kinyarwanda and English youth reproductive-health platform",
    description:
      "Built with Domari to give young people clear, stigma-free reproductive-health guidance in both Kinyarwanda and English with fast mobile-first loading.",
    impact: "Accessible bilingual architecture tuned for low-bandwidth mobile browsers",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Bilingual UI"],
    url: "https://ikirezi.tech",
    urlLabel: "ikirezi.tech",
  },
  {
    title: "Inzira Tourism Recommender",
    category: "AI & Data",
    period: "2025",
    tagline: "ALU Capstone: Random Forest travel recommender for Rwanda",
    description:
      "Matches travelers to Rwanda destinations by combining personal interest profiles with geographic proximity using trained Random Forest models served behind a clean web app.",
    impact: "End-to-end ML capstone deployed live from model training to public web UI",
    stack: ["Python", "Random Forest", "scikit-learn", "Web App"],
    url: "https://inzira-cdr7.onrender.com",
    urlLabel: "inzira-cdr7.onrender.com",
  },
  {
    title: "Pebla Mobile Payments",
    category: "Frontend & Mobile",
    period: "2024",
    tagline: "Cross-platform East Africa mobile payment application",
    description:
      "Built core customer-facing payment screens and responsive cross-platform user flows in React Native connected to production payment APIs.",
    impact: "Shipped clean mobile payment ergonomics for everyday East African users",
    stack: ["React Native", "TypeScript", "REST APIs"],
    url: "https://pebla.io",
    urlLabel: "pebla.io",
  },
];

export interface SkillGroup {
  domain: string;
  items: string[];
  note: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: "Frontend",
    items: [
      "TypeScript",
      "JavaScript",
      "Next.js (SSR/SSG)",
      "React",
      "React Native",
      "Redux",
      "Tailwind CSS",
      "English & Arabic RTL",
      "Technical SEO",
    ],
    note: "Fast, accessible interfaces built for real users on desktop and mobile.",
  },
  {
    domain: "Backend",
    items: [
      "Node.js",
      "Express",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "Supabase",
      "REST APIs",
      "Server-Sent Events",
      "RBAC & TOTP 2FA",
      "OAuth 2.0 & JWT",
      "Argon2id & SHA-256",
    ],
    note: "Multi-tenant APIs, double-entry financial ledgers, and strict auth boundaries.",
  },
  {
    domain: "Data & ML",
    items: [
      "Python",
      "SQL",
      "scikit-learn",
      "Random Forest",
      "Pandas",
      "Data Pipelines",
      "Scam & Risk Scoring",
    ],
    note: "Applied ML models, governance-ready annotation pipelines, and analytics.",
  },
  {
    domain: "Tools & Delivery",
    items: [
      "Docker",
      "GitHub Actions CI/CD",
      "Linux",
      "Git",
      "Automated Crash Testing",
      "Cross-Timezone Delivery",
    ],
    note: "Repeatable CI checks, clean PRs, and autonomous remote collaboration.",
  },
];

export const ABOUT = {
  heading: "Built for teams that need an engineer who owns the outcome.",
  paragraphs: [
    "I am an Honours Software Engineering graduate (Machine Learning specialization) from African Leadership University with 3+ years of production experience across frontend, backend, and applied data systems. I spent over two years working remotely across a 7-hour timezone gap with Japanese teams at Ready to Bloom, shipping 9 client applications, lifting sales by 30% through Next.js SSR and technical SEO, and managing Toyota data pipelines.",
    "At Domari Ltd and Lajik Tech, I have owned architecture end to end, from Kyoto City’s Japanese My Number Card portal to tamper-evident multi-tenant payment systems. I am now looking to join a focused engineering team full-time or on a long-term remote contract where I can ship core features from week one and grow with the product.",
  ],
} as const;

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Lajik Tech",
    location: "Kigali (Remote)",
    period: "Sep 2026 to Dec 2026",
    highlights: [
      "Built a multi-tenant backend and English/Arabic (RTL) web application with automated shop self-signup across 4 role dashboards.",
      "Secured access with tenant-isolated RBAC, encrypted TOTP 2FA, Argon2id hashing, and Redis-backed JWT sessions.",
      "Engineered a SHA-256 hash-chained double-entry payment tracker blocking overdrafts and duplicate payouts, verified across 5,000 automated crash-recovery test runs.",
      "Added live Server-Sent Events (SSE) syncing across POS terminals and kitchen TV displays.",
    ],
  },
  {
    role: "Founding Software Engineer",
    company: "Domari Ltd",
    location: "Kigali (Japan & Global Clients)",
    period: "Nov 2025 to Present",
    highlights: [
      "Built Kyoto Smart ID, a Japanese-language web application guiding Kyoto City residents through My Number Card steps and document checklists.",
      "Led Next.js architecture and technical SEO that ranked Domari among top search results in Africa.",
      "Built an internal capacity and QA tracker supporting a 98% data-quality target alongside Python/SQL pipelines and GitHub Actions CI/CD.",
      "Mentored 4 university engineering interns (ALU, UR, UNILAK) through architecture reviews and production launches.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Ready to Bloom",
    location: "Japan (Remote)",
    period: "Sep 2023 to Nov 2025",
    highlights: [
      "Rebuilt the company website and newsletter platform with Next.js SSR and technical SEO, contributing to a 30% increase in sales.",
      "Delivered 9 production client applications remotely across a 7-hour timezone gap with Japanese teams.",
      "Led data collection, annotation, and cleaning pipelines for a Toyota engagement with structured governance controls.",
      "Architected the backend for Okwi and built a multi-restaurant platform, solar Chart.js analytics dashboard, hostel app, and React Native features.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Elite-HYO-Group",
    location: "Kigali, Rwanda",
    period: "May 2023 to Sep 2023",
    highlights: [
      "Built the Next.js frontend, Node.js REST APIs, and relational schemas for a hospital management platform.",
      "Scaled production rollout to nearly 50 hospitals and 1,000+ active medical and administrative users.",
    ],
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Andela",
    location: "Kigali, Rwanda",
    period: "Feb 2023 to May 2023",
    highlights: [
      "Built the React 18 and TypeScript frontend for the Phantom public transport app with role-based dashboards and Google Maps bus simulation.",
      "Designed the relational schema and built the Node.js authentication API for registration, login, and password resets.",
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
    detail:
      "GPA 4.1 / 5.0 and Government of Rwanda Merit Bursary. Focus on software engineering, machine learning, databases, and distributed web systems.",
  },
  {
    degree: "Universal AI Program & Ethical AI for Decisions",
    school: "MIT Open Learning",
    period: "October 2026",
    detail:
      "Applied artificial intelligence foundations and responsible system design.",
  },
  {
    degree: "High School Diploma, Software Programming & Cybersecurity",
    school: "Rwanda Coding Academy, Nyabihu",
    period: "2019 to 2022",
    detail:
      "Intensive training in software programming, embedded systems, robotics, and cybersecurity. Returned in 2023 as Lead Facilitator for the GIZ, RCA, and The Gym Ideation & Prototyping Workshop.",
  },
];
