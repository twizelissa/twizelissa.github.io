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
  summary:
    "I am Elissa Twizeyimana, a Full-Stack Software Engineer with 3+ years shipping production systems across Japan and Africa. My work spans SHA-256 hash-chained financial ledgers, Kyoto City’s municipal ID portal, and a healthcare platform serving nearly 50 hospitals.",
  availabilityNote:
    "Based in Kigali, Rwanda. Available immediately for remote full-time and long-term contract roles across US, European, and Asian timezones.",
} as const;

export const RESUME = {
  label: "Download Resume (PDF)",
  shortLabel: "Resume (PDF)",
  href: "/cv/Elissa_Twizeyimana_CV_Full_Stack_Engineer.pdf",
} as const;

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: "3+ years",
    label: "Production engineering",
    detail: "Shipping remotely with teams in Japan and Africa",
  },
  {
    value: "5,000 runs",
    label: "Crash-recovery tests",
    detail: "Verified on a SHA-256 double-entry financial ledger",
  },
  {
    value: "~50 hospitals",
    label: "Healthcare scale",
    detail: "Serving over 1,000 active clinicians and staff",
  },
  {
    value: "+30% sales",
    label: "Measured lift",
    detail: "Delivered via Next.js SSR and SEO across 9 Japan apps",
  },
];

export interface CaseStudy {
  id: string;
  tabLabel: string;
  title: string;
  organization: string;
  period: string;
  metric: string;
  image: string;
  imageAlt: string;
  problem: string;
  architecture: string;
  outcome: string;
  stack: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "ledger",
    tabLabel: "Financial Ledger & POS",
    title: "Multi-tenant hospitality backend and SHA-256 ledger",
    organization: "Lajik Tech",
    period: "Sep 2026 to Dec 2026",
    metric: "5,000 automated crash-recovery test runs passed",
    image: "/images/case-ledger.webp",
    imageAlt:
      "Interlocking dark stone and brushed steel blocks pinned by a single cobalt fastener, representing a hash-chained double-entry financial ledger",
    problem:
      "Multi-branch hospitality operators needed real-time POS order flow, kitchen displays, and tamper-evident accounting across bilingual English and Arabic (RTL) interfaces without silent ledger drift on mid-transaction crashes.",
    architecture:
      "Built a multi-tenant Node.js, Express, and PostgreSQL core with tenant-isolated RBAC, Argon2id hashing, Redis-backed sessions, and encrypted TOTP MFA. Implemented a SHA-256 hash-chained double-entry ledger alongside Server-Sent Events streaming live order states to four role dashboards.",
    outcome:
      "Shipped four localized dashboards with live POS and TV streaming and validated transactional integrity across 5,000 automated crash-recovery test runs.",
    stack:
      "TypeScript, Next.js, Node.js, Express, PostgreSQL, Redis, Server-Sent Events, Argon2id, SHA-256",
  },
  {
    id: "kyoto",
    tabLabel: "Kyoto Smart ID",
    title: "Municipal identity and resident portal for Kyoto City",
    organization: "Domari Ltd (Japan Partner)",
    period: "Nov 2025 to Present",
    metric: "98% QA completion bar across cross-timezone releases",
    image: "/images/case-kyoto.webp",
    imageAlt:
      "Architectural concrete courtyard framing a single cobalt structural beam, representing civic infrastructure for Kyoto City",
    problem:
      "Delivering civic software for Japanese municipal stakeholders across a 7-hour timezone gap demanded strict release governance, reliable frontend accessibility, and zero regressions between handoffs.",
    architecture:
      "Engineered responsive React and TypeScript flows for the Kyoto Smart ID resident portal, paired with an internal capacity tracker, GitHub Actions CI/CD verification, technical SEO optimizations, and Python/SQL data pipelines.",
    outcome:
      "Sustained a 98% QA bar across every release cycle while mentoring four university engineering interns from ALU, UR, and UNILAK.",
    stack:
      "TypeScript, React, Next.js, Node.js, Python, SQL, GitHub Actions, Technical SEO",
  },
  {
    id: "healthcare",
    tabLabel: "Hospital Network",
    title: "Multi-hospital clinical operations platform",
    organization: "Elite-HYO-Group",
    period: "May 2023 to Sep 2023",
    metric: "Nearly 50 hospitals and 1,000+ active users supported",
    image: "/images/case-healthcare.webp",
    imageAlt:
      "Modular steel and frosted-glass grid with one highlighted cobalt junction, representing connected hospital operations",
    problem:
      "Regional medical teams across dozens of facilities struggled with fragmented patient workflows, inconsistent access control, and slow browser performance on variable hospital connections.",
    architecture:
      "Architected full-stack web workflows with structured REST APIs, role-based permissions, predictable client state, and optimized asset loading tailored to low-latency clinical use.",
    outcome:
      "Scaled reliably across nearly 50 healthcare facilities, supporting more than 1,000 active clinicians and administrative staff.",
    stack:
      "TypeScript, React, Next.js, Node.js, PostgreSQL, REST APIs, Role-Based Access Control",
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
  stack: string;
  url?: string;
  urlLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "OpportunitiesPlate",
    category: "Full-Stack",
    period: "2025 to Present",
    tagline: "Pan-African jobs, scholarships, and funding discovery platform",
    description:
      "Built a full-stack web platform aggregating verified jobs, internships, scholarships, and funding calls across Rwanda and remote global markets with fast search, structured Postgres persistence, and automated ingestion workflows.",
    impact: "Automated multi-source discovery with structured filtering and live publishing",
    stack: "Next.js, TypeScript, Supabase, PostgreSQL, Prisma, Tailwind CSS",
    url: "https://github.com/twizelissa",
    urlLabel: "GitHub",
  },
  {
    title: "FraudShield AI",
    category: "AI & Data",
    period: "2025",
    tagline: "Real-time mobile money fraud detection API and scoring engine",
    description:
      "Designed a machine learning fraud detection service for African mobile money transactions, combining feature engineering, scikit-learn classification pipelines, and a low-latency REST scoring backend.",
    impact: "Flags anomalous transfer patterns in real time with explainable risk scores",
    stack: "Python, FastAPI, scikit-learn, Pandas, PostgreSQL, Docker",
    url: "https://github.com/twizelissa",
    urlLabel: "GitHub",
  },
  {
    title: "Ikirezi",
    category: "Frontend & Mobile",
    period: "2025",
    tagline: "Full-stack commerce and local brand experience platform",
    description:
      "Engineered a responsive storefront and product catalog built for fast mobile browsing, structured checkout workflows, and clean content management.",
    impact: "Optimized mobile render paths and conversion-focused catalog navigation",
    stack: "Next.js, TypeScript, React, Node.js, PostgreSQL",
    url: "https://github.com/twizelissa",
    urlLabel: "GitHub",
  },
  {
    title: "Inzira",
    category: "Full-Stack",
    period: "2024",
    tagline: "Transit routing and live vehicle tracking application",
    description:
      "Developed a real-time commuter routing web app integrating interactive map telemetry, Redux state management, and authenticated Node.js services for urban transit operations.",
    impact: "Real-time map updates with clean role separation for drivers and operators",
    stack: "React 18, TypeScript, Redux Toolkit, Google Maps API, Node.js",
    url: "https://github.com/twizelissa",
    urlLabel: "GitHub",
  },
  {
    title: "Pebla",
    category: "Frontend & Mobile",
    period: "2024",
    tagline: "Cross-platform mobile application and API integration",
    description:
      "Built reusable mobile interfaces, offline-resilient state flows, and authenticated API sync designed for reliable daily use on constrained connections.",
    impact: "Consistent UI ergonomics and predictable offline state recovery",
    stack: "React Native, TypeScript, REST APIs, Node.js",
  },
  {
    title: "Solar Telemetry Dashboard",
    category: "AI & Data",
    period: "2024",
    tagline: "Interactive energy production monitoring for Japanese client",
    description:
      "Delivered a data visualization dashboard with Chart.js and Next.js SSR tracking live generation metrics, historical trends, and site anomalies for an energy client in Japan.",
    impact: "Replaced static spreadsheet exports with live browser-based monitoring",
    stack: "Next.js, TypeScript, Chart.js, Python, SQL",
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Engineer (Contract)",
    company: "Lajik Tech",
    location: "Remote",
    period: "Sep 2026 to Dec 2026",
    summary:
      "Architected a multi-tenant hospitality operations backend and four bilingual English and Arabic (RTL) web dashboards.",
    highlights: [
      "Built tenant-isolated RBAC, Argon2id password hashing, Redis sessions, JWT auth, and encrypted TOTP multi-factor authentication.",
      "Engineered a SHA-256 hash-chained double-entry financial ledger verified through 5,000 automated crash-recovery test runs.",
      "Implemented Server-Sent Events (SSE) for real-time POS order dispatch and live kitchen TV displays.",
    ],
  },
  {
    role: "Founding Software Engineer",
    company: "Domari Ltd",
    location: "Kigali, Rwanda (Japan & Global Clients)",
    period: "Nov 2025 to Present",
    summary:
      "Lead full-stack engineering delivery for international partner products including Kyoto City’s Smart ID municipal portal.",
    highlights: [
      "Shipped production web modules for Kyoto Smart ID alongside an internal team capacity and QA tracker maintaining a 98% QA bar.",
      "Built GitHub Actions CI/CD release checks, technical SEO improvements, and Python/SQL analytics pipelines.",
      "Mentored four university software engineering interns from ALU, University of Rwanda, and UNILAK through code reviews and architecture pairing.",
    ],
  },
  {
    role: "Full-Stack Software Engineer",
    company: "Ready to Bloom",
    location: "Japan (Remote)",
    period: "Sep 2023 to Nov 2025",
    summary:
      "Delivered nine production client web applications and data integrations remotely across a 7-hour timezone difference with Japan.",
    highlights: [
      "Migrated key client storefronts to Next.js SSR with structured technical SEO, contributing to a 30% lift in sales.",
      "Built automated data pipelines supporting Toyota workflows, backend services for Okwi, and a Chart.js solar monitoring dashboard.",
      "Owned end-to-end feature delivery from database schema design to UI polish and release QA.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Elite-HYO-Group",
    location: "Kigali, Rwanda",
    period: "May 2023 to Sep 2023",
    summary:
      "Engineered full-stack clinical management workflows deployed across regional hospital networks.",
    highlights: [
      "Supported production operations across nearly 50 hospitals with more than 1,000 active medical and administrative users.",
      "Improved frontend responsiveness and API reliability for daily clinical workflows.",
    ],
  },
  {
    role: "Software Engineering Apprentice",
    company: "Andela",
    location: "Kigali, Rwanda",
    period: "Feb 2023 to May 2023",
    summary:
      "Collaborated in an agile product team shipping the Phantom urban transit tracking platform.",
    highlights: [
      "Built React 18, TypeScript, Redux, and Google Maps tracking interfaces backed by a Node.js authentication API.",
      "Practiced test-driven development, pull-request reviews, and automated CI pipelines.",
    ],
  },
];

export interface CapabilityRow {
  domain: string;
  technologies: string;
  focus: string;
}

export const CAPABILITIES: CapabilityRow[] = [
  {
    domain: "Frontend & Interfaces",
    technologies: "TypeScript, React 18/19, Next.js (App Router, SSR/SSG), Redux, Tailwind CSS, HTML5, CSS3, RTL localization",
    focus: "Accessible, fast-rendering interfaces built for desktop, mobile, and multilingual users.",
  },
  {
    domain: "Backend & Systems",
    technologies: "Node.js, Express, FastAPI, PostgreSQL, Prisma, Redis, REST APIs, Server-Sent Events, JWT, Argon2id, TOTP MFA",
    focus: "Multi-tenant APIs, double-entry financial ledgers, strict RBAC, and crash-resilient state.",
  },
  {
    domain: "Data, ML & Delivery",
    technologies: "Python, SQL, scikit-learn, Pandas, Docker, Linux, GitHub Actions CI/CD, Supabase, Technical SEO",
    focus: "Automated data pipelines, fraud scoring models, repeatable CI checks, and zero-drama deploys.",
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
    school: "African Leadership University (ALU)",
    period: "Coursework Completed 2026 (Graduation 2027)",
    detail:
      "GPA 4.1 / 5.0. Awarded the Government of Rwanda Merit Bursary. Specialized in machine learning systems and applied software architecture.",
  },
  {
    degree: "Lead Facilitator & Organizer, Ideation & Prototyping Workshop",
    school: "African Leadership University (ALU)",
    period: "2024 to 2025",
    detail:
      "Facilitated hands-on product discovery and rapid prototyping sessions guiding student builders from problem framing to working software prototypes.",
  },
];
