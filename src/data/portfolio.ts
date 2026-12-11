export interface ProjectArchitectureNode {
  label: string;
  sublabel: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  previewType: "agent" | "crystal" | "ats" | "fashion" | "eda";
  description: string;
  highlights: string[];
  telemetry: { label: string; value: string }[];
  tags: string[];
  roadmap?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  blueprint: {
    overview: string;
    pipeline: ProjectArchitectureNode[];
    engineeringDecisions: string[];
  };
}

export type ProjectCategory =
  | "All Systems"
  | "AI Agents & GenAI"
  | "Crystal / Enterprise Systems"
  | "Full-Stack SaaS"
  | "Data Intelligence";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All Systems",
  "AI Agents & GenAI",
  "Crystal / Enterprise Systems",
  "Full-Stack SaaS",
  "Data Intelligence",
];

export const PROFILE = {
  name: "Oindrila Chatterjee",
  firstName: "Oindrila",
  lastName: "Chatterjee",
  monogram: "OC",
  hudLabel: "RECRUITER HUD: ACTIVE",
  hudSublabel: "OPEN TO SDE + AI ENG ROLES",
  headline: "MCA Candidate | Full-Stack AI SaaS Builder | Python, Oracle PL/SQL, Next.js & Generative AI",
  secondaryHeadline:
    "MCA Candidate | Python, Oracle PL/SQL & Generative AI Developer",
  tagline:
    "“Architecting intelligent systems and AI-powered workflows with a human-centered approach.”",
  summaryLead:
    "MCA candidate at Techno Main Salt Lake with a strong BCA foundation from KIIT University (2023–2026) and hands‑on experience building scalable, AI‑powered applications.",
  summaryBody:
    "Highly proficient in Python and Oracle PL/SQL for robust backend and database operations. Adept at developing production‑ready solutions, managing complex relational databases, and applying a strong focus on object‑oriented programming and algorithmic problem‑solving.",
  location: "Kolkata, India",
  phone: "+91 9007098009",
  phoneHref: "tel:+919007098009",
  email: "oindrilac04@gmail.com",
  emailHref: "mailto:oindrilac04@gmail.com",
  linkedin: "https://www.linkedin.com/in/oindrila-chatterjee-4258a5276",
  github: "https://github.com/oindrilaverse",
  resumeHref: "/Oindrilla_Chatterjee_Resume.pdf",
  resumeFilename: "Oindrilla_Chatterjee_Resume.pdf",
  avatar: "/profile.jpg",
  heroVideo: "/hero-video.mp4",
  footerSignoff: "Oindrila Chatterjee © 2026",
  footerRole: "Creative Developer // AI Specialist",
} as const;

export const SUMMARY_TECHNICAL_LINES = [
  { label: "Languages", value: "Python, PL/SQL, SQL, JavaScript, TypeScript" },
  { label: "Tools & Platforms", value: "Git, GitHub, VS Code, Vercel, Render" },
  { label: "Databases", value: "Oracle, MySQL, PostgreSQL, Supabase" },
  {
    label: "Concepts",
    value: "OOP, Data Structures & Algorithms, DBMS, REST APIs, Responsive Web Design",
  },
  {
    label: "AI & Generative",
    value: "Google Gemini API, Prompt Engineering, LLM Integration, Generative AI",
  },
] as const;

export const CORE_ARSENAL = [
  { name: "Python", detail: "Backend, EDA & Agentic Pipelines", iconKey: "terminal" as const },
  { name: "Oracle PL/SQL", detail: "Stored Procedures & Triggers", iconKey: "database" as const },
  { name: "SQL", detail: "Relational Modeling & Guarded Queries", iconKey: "cpu" as const },
] as const;

export const SOFT_SKILLS = [
  { name: "Quick Thinking", iconKey: "zap" as const },
  { name: "Problem Solving", iconKey: "search" as const },
  { name: "Adaptability", iconKey: "globe" as const },
  { name: "Communication", iconKey: "message" as const },
  { name: "Creativity", iconKey: "lightbulb" as const },
  { name: "Collaboration", iconKey: "users" as const },
] as const;

export const TECH_STACK_CATEGORIES = [
  {
    title: "Languages & Core",
    iconKey: "terminal" as const,
    skills: ["Python", "Oracle PL/SQL", "SQL", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend Engineering",
    iconKey: "layout" as const,
    skills: ["HTML", "CSS", "JavaScript", "Next.js", "React", "Tailwind CSS", "Framer Motion", "Zustand"],
  },
  {
    title: "Backend & APIs",
    iconKey: "server" as const,
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Pydantic"],
  },
  {
    title: "Database Systems",
    iconKey: "database" as const,
    skills: ["Oracle", "MySQL", "PostgreSQL", "Prisma ORM", "Supabase"],
  },
  {
    title: "Authentication & Guardrails",
    iconKey: "shield" as const,
    skills: ["Supabase Auth", "Row-Level Security", "SQL Guardrails", "HITL Escalation"],
  },
  {
    title: "AI & Intelligence",
    iconKey: "brain" as const,
    skills: ["Google Gemini API", "Prompt Engineering", "LLM Integration", "Generative AI", "ReAct Agents"],
  },
  {
    title: "Infrastructure & Cloud",
    iconKey: "rocket" as const,
    skills: ["Vercel", "Render", "OCI Autonomous DB"],
  },
  {
    title: "Tools & CS Foundations",
    iconKey: "cpu" as const,
    skills: ["Git", "GitHub", "VS Code", "OOP", "DSA", "DBMS", "Responsive Web Design"],
  },
] as const;

export const CERTIFICATIONS = [
  {
    name: "Generative AI Fundamentals",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/verify/FOH2ORQZ4AK1",
    verified: true,
    credentialNote: "Verified Coursera Credential",
  },
  {
    name: "Prompt Engineering Basics",
    issuer: "IBM",
    link: "https://www.coursera.org/account/accomplishments/verify/FOH2ORQZ4AK1",
    verified: true,
    credentialNote: "Verified Coursera Credential",
  },
  {
    name: "Prompt Engineering for ChatGPT",
    issuer: "Vanderbilt University",
    link: "https://www.coursera.org/account/accomplishments/verify/5AXU17IQKQW3",
    verified: true,
    credentialNote: "Verified Coursera Credential",
  },
  {
    name: "Deloitte Technology Job Simulation",
    issuer: "Deloitte",
    link: null,
    verified: true,
    credentialNote: "Virtual Experience Program",
  },
] as const;

export const WORK_EXPERIENCE = [
  {
    id: "inamigos",
    role: "AI Web Developer Intern",
    organization: "InAmigos Foundation",
    period: "Apr 2026 – May 2026 · Remote",
    badge: "Active AI & Next.js Engineering",
    highlights: [
      "Audited and reviewed the organization’s existing website and user experience.",
      "Identified usability, design, and performance bottlenecks and proposed AI‑enhanced solutions.",
      "Implemented AI‑driven features (prompt‑engineered content generation, intelligent search) using Next.js, TypeScript, and Gemini APIs.",
      "Collaborated with cross‑functional teams to integrate backend services and improve data flow.",
    ],
    tags: ["Next.js", "TypeScript", "Google Gemini API", "UX Audit", "Prompt Engineering"],
  },
  {
    id: "orange-securitas",
    role: "Operations & Data Intern (IT & Compliance)",
    organization: "Orange Securitas Private Limited",
    period: "Dec 2025 – Feb 2026",
    badge: "SAP & Enterprise Compliance",
    highlights: [
      "Managed compliance datasets, improving data accessibility by 25%",
      "Streamlined workflows, reducing manual errors by 20%",
      "Worked with SAP systems supporting payroll and staffing processes",
    ],
    metrics: [
      { label: "Data Accessibility", value: "+25%" },
      { label: "Manual Error Reduction", value: "-20%" },
      { label: "Enterprise ERP", value: "SAP Systems" },
    ],
    tags: ["SAP Systems", "Compliance Data", "Workflow Optimization", "Payroll & Staffing"],
  },
] as const;

export const EDUCATION = [
  {
    id: "mca",
    degree: "Master of Computer Applications (MCA)",
    institution: "Techno Main Salt Lake, Kolkata",
    period: "2026 – 2028",
    highlight: "WBJECA 2026 — General Merit Rank: 797",
    status: "Current",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "KIIT University",
    period: "Graduated: 2026 (2023 – 2026)",
    highlight: "Strong foundation in OOP, DBMS, Data Structures & Algorithms",
    status: "Completed",
  },
] as const;

export const CREATIVE_COLLABORATIONS = [
  {
    brand: "Tony & Guy",
    reach: "Millions of Views",
    focus: "Creative Branding",
  },
  {
    brand: "Birds of Paradyes",
    reach: "High Engagement",
    focus: "Visual Storytelling",
  },
] as const;

export const TRANSFERABLE_CREATIVE_SKILLS = [
  { label: "Visual Storytelling", iconKey: "video" as const },
  { label: "Brand Strategy", iconKey: "megaphone" as const },
  { label: "User Engagement", iconKey: "heart" as const },
  { label: "Design Thinking", iconKey: "palette" as const },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "expense-auditor",
    code: "AGENT_01",
    title: "ExpenseAuditor",
    subtitle: "Autonomous Multi-Agent Orchestrator & SQL Analyst",
    categoryLabel: "AI AGENTS • ORACLE PL/SQL • COMPLIANCE",
    categories: ["AI Agents & GenAI", "Data Intelligence"],
    previewType: "agent",
    description:
      "Autonomous expense auditing and guarded Text-to-SQL system uniting a Gemini Reason → Act → Observe agent with Oracle PL/SQL stored procedures (SP_EVALUATE_BUDGET), immutable AUDIT_LOGS telemetry, and a Human-in-the-Loop review queue.",
    highlights: [
      "Dual Oracle Connectivity (11g XE Thick Mode & OCI Autonomous DB Thin TLS)",
      "Deterministic Oracle PL/SQL budget evaluation (OK / WARNING / EXCEEDED)",
      "Prompt-injection fencing & 3-day split-transaction structuring detection",
      "Read-only SQL guardrail with automatic ORA- self-healing retries",
    ],
    telemetry: [
      { label: "Eval Suite", value: "20 / 20 (100%)" },
      { label: "API Integration", value: "7 / 7 Passing" },
      { label: "DB Modes", value: "11g Thick / OCI Thin" },
    ],
    tags: [
      "Python",
      "Google Gemini API",
      "Oracle 11g / OCI",
      "Oracle PL/SQL",
      "FastAPI",
      "Pydantic",
      "Streamlit",
    ],
    liveUrl: "https://agent-expense-auditor-xi.vercel.app/",
    liveLabel: "Live Platform",
    repoUrl: "https://github.com/oindrilaverse/AGENT-EXPENSE-AUDITOR",
    repoLabel: "Source Code",
    blueprint: {
      overview:
        "Engineered around real enterprise database constraints: deterministic monthly math executes inside Oracle PL/SQL SP_EVALUATE_BUDGET so the LLM never hallucinates arithmetic, while Gemini drives multimodal receipt extraction, stateful ReAct compliance reasoning, and guarded natural-language SQL queries.",
      pipeline: [
        { label: "Multimodal Extractor", sublabel: "Gemini → ExtractedExpense" },
        { label: "ReAct Agent Loop", sublabel: "Reason → Act → Observe" },
        { label: "Oracle PL/SQL", sublabel: "SP_EVALUATE_BUDGET" },
        { label: "Guardrails & HITL", sublabel: "Risk >= 60 → Review Queue" },
      ],
      engineeringDecisions: [
        "Pre-audit sequence ID reservation (next_expense_id()) prevents self-duplicate false positives while preserving real-time AUDIT_LOGS step tracing.",
        "Word-boundary regex SQL guard blocks DDL/DML mutations while permitting safe column names (e.g., created_at), plus a 3-attempt ORA- self-correction loop.",
        "RunTelemetry logs per-step latency (ms), input/output tokens, and estimated USD cost directly into Oracle AUDIT_LOGS.",
      ],
    },
  },
  {
    id: "crystal-people-lite",
    code: "CRYSTAL_02",
    title: "Crystal People (Lite)",
    subtitle: "Crystal Intelligence & AI Performance Telemetry Workspace",
    categoryLabel: "CRYSTAL • ENTERPRISE HR INTELLIGENCE",
    categories: ["Crystal / Enterprise Systems", "AI Agents & GenAI", "Full-Stack SaaS"],
    previewType: "crystal",
    description:
      "AI-assisted monthly performance check-in workspace for a 20-person team featuring instant Manager/Employee role switching, 3-dimension scoring (Output Quality, Attendance, Teamwork), Recharts trajectory analytics, and structured Gemini AI workflows.",
    highlights: [
      "Manager & Employee Dual-View Workspace across 20 seeded employees",
      "AI Feedback Polisher + Score–Comment Consistency Check (/api/ai/polish)",
      "AI Growth Insights & Ask Crystal AI Natural-Language HR Q&A",
      "Supabase PostgreSQL persistence with automatic Local Demo Mode fallback",
    ],
    telemetry: [
      { label: "Seeded Roster", value: "20 Employees" },
      { label: "AI Routes", value: "3 Strict JSON APIs" },
      { label: "Scoring Dimensions", value: "Output · Att · Team" },
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Recharts",
      "Google Gemini API",
    ],
    liveUrl: "https://crystal-people-eight.vercel.app/",
    liveLabel: "Live Workspace",
    repoUrl: "https://github.com/oindrilaverse/crystal-people",
    repoLabel: "Source Code",
    blueprint: {
      overview:
        "Built to remove friction from monthly engineering and operations check-ins without sacrificing honesty. Instead of decorative chatbots, every Gemini endpoint solves a concrete workflow bottleneck using strict JSON output schemas.",
      pipeline: [
        { label: "Role Switcher UI", sublabel: "Manager / Employee Views" },
        { label: "Check-in Drawer", sublabel: "1–5 Dimension Scoring" },
        { label: "Gemini JSON Routes", sublabel: "/polish · /summary · /ask" },
        { label: "Supabase / Demo", sublabel: "PostgreSQL + Local Fallback" },
      ],
      engineeringDecisions: [
        "Score–comment consistency validation flags mismatched reviews (e.g., low numeric scores paired with overly positive notes) before submission.",
        "Trajectory charts plot monthly Overall, Output Quality, Attendance, and Teamwork trends via Recharts LineChart.",
        "Graceful dual-mode data layer automatically falls back to localStorage demo persistence when Supabase env credentials are absent.",
      ],
    },
  },
  {
    id: "hireready-ai",
    code: "SAAS_03",
    title: "HireReady.AI",
    subtitle: "AI-Powered SaaS Resume Analyzer",
    categoryLabel: "AI SAAS • NLP • RECRUITMENT TECH",
    categories: ["Full-Stack SaaS", "AI Agents & GenAI"],
    previewType: "ats",
    description:
      "HireReady.AI is a production-ready AI-powered SaaS platform that analyzes resumes, generates ATS optimization reports, identifies skill gaps, and helps users match with relevant job opportunities. Built with secure authentication, persistent user data, AI-powered resume analysis, PDF parsing, and cloud deployment.",
    highlights: [
      "AI Resume Analysis",
      "ATS Optimization",
      "Job Matching",
      "Authentication",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Gemini API",
      "SaaS",
      "Cloud Deployment",
    ],
    telemetry: [
      { label: "Auth & Storage", value: "Supabase + Prisma" },
      { label: "AI Engine", value: "Google Gemini API" },
      { label: "Deployment", value: "Vercel + Render" },
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Zustand",
      "Supabase Auth",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "PostgreSQL",
      "Prisma",
      "Vercel",
      "Render",
    ],
    liveUrl: "https://hire-ready-ai-v2.vercel.app/",
    liveLabel: "Launch Live SaaS",
    repoUrl: "https://github.com/oindrilaverse/HireReady.ai-V2",
    repoLabel: "Source Code",
    blueprint: {
      overview:
        "End-to-end full-stack SaaS uniting a Next.js + Zustand frontend with a Node.js/Express backend, Supabase authentication, PostgreSQL/Prisma persistence, PDF parsing, and Google Gemini ATS evaluation pipelines.",
      pipeline: [
        { label: "PDF Ingestion", sublabel: "Resume Text Extraction" },
        { label: "Supabase Auth", sublabel: "Secure User Sessions" },
        { label: "Gemini ATS Engine", sublabel: "Gap & Keyword Scoring" },
        { label: "PostgreSQL / Prisma", sublabel: "Persistent Reports" },
      ],
      engineeringDecisions: [
        "Decoupled Next.js client deployed on Vercel communicating with Node.js + Express API pipelines on Render.",
        "Structured ATS optimization reports highlight exact missing competencies and actionable bullet rewrites.",
        "Persistent user history backed by PostgreSQL & Prisma ORM for longitudinal resume iterations.",
      ],
    },
  },
  {
    id: "attiresense",
    code: "VISION_04",
    title: "AttireSense",
    subtitle: "AI-Powered Fashion Intelligence",
    categoryLabel: "GENERATIVE AI • 3D WEB • STYLE ENGINE",
    categories: ["Full-Stack SaaS", "AI Agents & GenAI"],
    previewType: "fashion",
    description:
      "Cinematic web application suggesting personalized outfits based on skin tone, body shape, and modern style metrics.",
    highlights: [
      "AI Fashion Recommendations",
      "Personalized Reports",
      "Prompt Engineering",
      "User-Centric Interface",
    ],
    roadmap:
      "Future roadmap includes transformation into a complete full-stack platform with Login Auth and User Dashboards.",
    telemetry: [
      { label: "Rendering", value: "React + Three.js" },
      { label: "Personalization", value: "Tone · Shape · Style" },
      { label: "Roadmap", value: "Auth + Dashboards" },
    ],
    tags: ["React", "AI Logic", "Three.js", "Design Thinking"],
    liveUrl: "https://oindrilaverse.github.io/THE-ATTIRE-SENSE/",
    liveLabel: "Live Platform",
    repoUrl: "https://github.com/oindrilaverse/THE-ATTIRE-SENSE",
    repoLabel: "Source Code",
    blueprint: {
      overview:
        "Interactive generative fashion recommendation application translating user attributes—skin tone, body shape, occasion, and weather—into curated outfit reports within a Three.js-enhanced cinematic UI.",
      pipeline: [
        { label: "Attribute Matrix", sublabel: "Skin Tone & Body Shape" },
        { label: "Prompt Engine", sublabel: "Contextual Style Logic" },
        { label: "Three.js Canvas", sublabel: "Cinematic 3D Interface" },
        { label: "Style Report", sublabel: "Personalized Recommendations" },
      ],
      engineeringDecisions: [
        "Prompt-engineered recommendation parameters adapt outfit color palettes and silhouettes to user inputs.",
        "Architected with clean modular React components to support future authentication and user lookbook dashboards.",
      ],
    },
  },
  {
    id: "student-performance",
    code: "DATA_05",
    title: "Student Performance Analysis",
    subtitle: "Data Intelligence & Visualization",
    categoryLabel: "DATA INTELLIGENCE • PYTHON • EDA",
    categories: ["Data Intelligence"],
    previewType: "eda",
    description:
      "Data-driven insights into academic patterns using advanced Python EDA techniques and visualization libraries.",
    highlights: [
      "Academic Pattern Recognition",
      "Data Visualization",
      "Trend Analysis",
    ],
    telemetry: [
      { label: "Core Stack", value: "Python + Pandas" },
      { label: "Methodology", value: "Statistical EDA" },
      { label: "Focus", value: "Attendance & Scores" },
    ],
    tags: ["Python", "Pandas", "EDA", "Data Intelligence"],
    blueprint: {
      overview:
        "Exploratory data analysis pipeline cleaning academic datasets and surfacing correlations across attendance, study behaviors, and exam outcomes using Python statistical visualizations.",
      pipeline: [
        { label: "Data Cleaning", sublabel: "Nulls & Outliers" },
        { label: "Pandas Processing", sublabel: "Feature Aggregation" },
        { label: "Pattern Mining", sublabel: "Attendance vs Scores" },
        { label: "Visual Insights", sublabel: "Distribution & Trends" },
      ],
      engineeringDecisions: [
        "Standardized preprocessing workflow handles missing academic records and normalizes evaluation bands.",
        "Multi-variate correlation and distribution plots isolate key drivers behind student performance shifts.",
      ],
    },
  },
];

export const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
] as const;
