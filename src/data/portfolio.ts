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

export const CORE_TECHNOLOGIES: string[] = [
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

export interface CaseStudy {
  id: string;
  tabLabel: string;
  organization: string;
  period: string;
  title: string;
  image: string;
  imageAlt: string;
  problem: string;
  decision: string;
  result: string;
  stack: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ledger",
    tabLabel: "Payment Ledger & POS",
    organization: "Lajik Tech",
    period: "Sep 2026 to Dec 2026",
    title: "Multi-tenant payment backend and bilingual real-time POS",
    image: "/images/case-ledger.webp",
    imageAlt:
      "Dark stone and brushed steel interlocking blocks pinned by a cobalt fastener, representing a hash-chained financial ledger",
    problem:
      "Multi-branch hospitality operators needed instant shop onboarding, English and Arabic (RTL) dashboards, and strict accounting without overdrafts or balance drift on crashes.",
    decision:
      "Used an append-only SHA-256 hash-chained double-entry ledger inside PostgreSQL transactions with tenant-isolated RBAC, Argon2id, encrypted TOTP 2FA, Redis sessions, and live SSE streaming.",
    result:
      "Shipped 4 localized role dashboards and verified zero balance corruption across 5,000 automated crash-recovery test runs.",
    stack: "TypeScript, Next.js, Node.js, PostgreSQL, Redis, SSE, SHA-256, RTL",
  },
  {
    id: "kyoto",
    tabLabel: "Kyoto Smart ID",
    organization: "Domari Ltd (Japan Partner)",
    period: "Nov 2025 to Present",
    title: "Japanese municipal resident portal for Kyoto City",
    image: "/images/case-kyoto.webp",
    imageAlt:
      "Architectural concrete courtyard with a single cobalt beam, representing municipal digital infrastructure for Kyoto City",
    problem:
      "Kyoto City residents struggled with complex My Number Card paperwork rules, while releases had to ship cleanly across a 7-hour Kigali to Japan timezone gap.",
    decision:
      "Modeled municipal eligibility as a deterministic typed step-by-step flow in Next.js so residents get exact office checklists and partners can update Japanese copy safely.",
    result:
      "Delivered Kyoto Smart ID alongside internal QA/capacity tooling holding a 98% QA bar while mentoring 4 university interns.",
    stack: "Next.js, React, TypeScript, Tailwind CSS, Python, SQL, GitHub Actions",
  },
  {
    id: "healthcare",
    tabLabel: "Hospital Network",
    organization: "Elite-HYO-Group",
    period: "May 2023 to Sep 2023",
    title: "Clinical platform scaled to nearly 50 regional hospitals",
    image: "/images/case-healthcare.webp",
    imageAlt:
      "Modular steel and frosted-glass grid with one cobalt node, representing connected regional hospitals",
    problem:
      "Regional hospitals needed reliable daily patient and administrative workflows that stayed responsive on variable clinic internet connections.",
    decision:
      "Built normalized PostgreSQL schemas and lean paginated Node.js REST endpoints backing a fast Next.js frontend with strict facility-level access control.",
    result:
      "Scaled smoothly across nearly 50 hospitals supporting more than 1,000 active clinicians and administrative staff.",
    stack: "Next.js, React, TypeScript, Node.js, PostgreSQL, REST APIs",
  },
];

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  stack: string;
  url: string;
  urlLabel: string;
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
  summary: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Lajik Tech, Kigali",
    period: "Sep 2026 to Dec 2026",
    summary:
      "Built the multi-tenant payment backend, SHA-256 ledger, TOTP 2FA security layer, and four English/Arabic (RTL) POS dashboards.",
  },
  {
    role: "Founding Software Engineer",
    company: "Domari Ltd, Kigali",
    period: "Nov 2025 to Present",
    summary:
      "Led Next.js architecture, Kyoto Smart ID delivery, technical SEO ranking Domari across Africa, CI/CD, and mentoring 4 university interns.",
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Ready to Bloom, Japan (Remote)",
    period: "Sep 2023 to Nov 2025",
    summary:
      "Shipped 9 client apps across a 7-hour timezone gap, lifted sales 30% via Next.js SSR and technical SEO, led Toyota data pipelines, and built Okwi’s backend plus a solar Chart.js dashboard.",
  },
  {
    role: "Full-Stack Developer",
    company: "Elite-HYO-Group, Kigali",
    period: "May 2023 to Sep 2023",
    summary:
      "Built the Next.js frontend, Node.js APIs, and relational database scaled to nearly 50 hospitals and 1,000+ active users.",
  },
  {
    role: "Full-Stack Developer Intern",
    company: "Andela, Kigali",
    period: "Feb 2023 to May 2023",
    summary:
      "Built React 18/TypeScript dashboards, Google Maps bus tracking, and a Node.js authentication API for the Phantom transit app.",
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
