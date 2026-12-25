export type ExperienceDomain =
  | "All"
  | "AI & RAG"
  | "Cloud & Backend"
  | "Data & Analytics"
  | "Integrations & Product";

export interface ExperienceBullet {
  text: string;
  domain: Exclude<ExperienceDomain, "All">;
}

export interface RoleProgression {
  title: string;
  period: string;
  type: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  summary: string;
  items: string[];
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  problem: string;
  architectureNotes: string[];
  tradeoffs: string[];
  engineeringFocus: string[];
  evaluation: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  stack: string[];
  githubUrl: string;
  repoHint: string;
  liveDemoUrl?: string;
  screenshotPath?: string;
  diagramType: "escalate-ai" | "advanced-rag";
  caseStudy: ProjectCaseStudy;
}

export interface HonorItem {
  title: string;
  issuerOrContext: string;
  date: string;
  association?: string;
  outcome: string;
  credentialUrl?: string;
}

export type CertificationCategory = "AI & ML" | "Security" | "Analytics & CS";

export interface CertificationItem {
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
  category: CertificationCategory;
}

export const PROFILE = {
  name: "Harish Sivakumar",
  initials: "HS",
  identity: "Software Engineer | Full Stack · Backend · Applied AI",
  headline: "Full stack products, analytics, workflow automation, and applied AI.",
  heroSummary:
    "Software engineer building full stack products, analytics, workflow automations, and internal tools",
  location: "India · Open to Global Opportunities",
  availability: "Open to Software, Full Stack, Backend & Applied AI roles",
  resumePath: "/Harish-Sivakumar-Resume.pdf",
  links: {
    github: "https://github.com/HarishSivakumar",
    linkedin: "https://www.linkedin.com/in/harish2101",
    medium: "https://medium.com/@harish210105/about",
    email: "harish210105@gmail.com",
  },
  // Place a real photograph at public/images/harish-portrait.jpg and set hasPortrait: true
  portraitPath: "/images/harish-portrait.jpg",
  hasPortrait: false,
} as const;

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "highlights", label: "Scope" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "honors", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const ABOUT_PARAGRAPHS = [
  "I’m a Software Engineer focused on building practical software and AI-powered products. My journey into engineering began during college, when I joined ZipTier, an AI marketing and sales SaaS startup, as an AI Engineering Intern.",

  "What started as an internship evolved into a full-time role as a Full Stack Engineer working across AI and Analytics. Since then, I’ve shipped production systems spanning backend services, APIs, RAG pipelines, analytics, workflow automations, internal tools, and customer-facing product features.",

  "I’m targeting Software Engineer, Full Stack Engineer, Backend Engineer, and Applied AI Engineer roles. My analytics and data engineering experience supports that focus: building reliable product systems from APIs and data pipelines to AI workflows.",

  "I learn by building, take ownership of problems, and enjoy turning ideas into working solutions while continuously exploring new technologies and engineering challenges.",
];

export const CAREER_INTERESTS = [
  "Software Engineering",
  "Full Stack Engineering",
  "Backend Engineering",
  "Applied AI Engineering",
];

export const ENGINEERING_HIGHLIGHTS: HighlightMetric[] = [
  {
    value: "60+",
    label: "AWS Lambda Functions",
    detail:
      "Built and maintained serverless compute powering AI workflows, REST/GraphQL APIs, analytics, and third-party integrations.",
  },
  {
    value: "5–6s → 2–3s",
    label: "Critical Page Load Latency",
    detail:
      "Resolved frontend and backend bottlenecks and tuned Core Web Vitals (INP, LCP) across desktop, tablet, and mobile.",
  },
  {
    value: "~95%",
    label: "Errors Captured via ICM & RCA",
    detail:
      "Approximate internal figure associated with incident management and severity/escalation workflows; the underlying measurement window and denominator are not published.",
  },
  {
    value: "30+ each",
    label: "DynamoDB & Redshift Tables",
    detail:
      "Engineered operational NoSQL tables and analytical Redshift schemas (MVs, stored procedures, CTEs) relied on by ~95% of core services.",
  },
  {
    value: "25 MB",
    label: "Containerized Hybrid RAG",
    detail:
      "Built Bedrock + Pinecone dense/sparse retrieval pipelines up to 25 MB, containerized via Amazon ECR for reliable deploys.",
  },
  {
    value: "70–90%",
    label: "Engineering & Ops Automation",
    detail:
      "Built internal tooling and workflow automations, including lead follow-up across Apollo and Gmail (~70–80% productivity improvement), automated QA (70–80%), and AI-agent docs (80–90% faster).",
  },
];

export const ZIPTIER_EXPERIENCE = {
  company: "ZipTier",
  companyContext: "AI-powered marketing & sales SaaS platform",
  overallPeriod: "June 2025 – Present",
  roles: [
    {
      title: "Full Stack Engineer, AI and Analytics",
      period: "January 2026 – Present",
      type: "Full-Time",
      summary:
        "Transitioned from internship to full-time ownership across backend systems, AI pipelines, analytics, workflow automation, internal tooling, and product infrastructure.",
    },
    {
      title: "AI Engineering Intern",
      period: "June 2025 – January 2026",
      type: "Internship",
      summary:
        "Joined while completing undergraduate studies to ship production AI features, document retrieval infrastructure, and SaaS workflow integrations.",
    },
  ] as RoleProgression[],
  contributions: [
    {
      text: "Built and maintained 60+ AWS Lambda functions supporting AI-powered applications, analytics, integrations, and core business workflows.",
      domain: "Cloud & Backend",
    },
    {
      text: "Built lead follow-up workflows across Apollo, email inboxes, and Gmail to identify ideal customer prospects, track where potential customers stand, and prompt timely follow-up; estimated 70–80% improvement in follow-up productivity.",
      domain: "Integrations & Product",
    },
    {
      text: "Implemented discount code support with Stripe for the subscription checkout flow.",
      domain: "Integrations & Product",
    },
    {
      text: "Built workflow automations and AI-assisted engineering setups with Claude Code, Claude Skills and plugins, Claude Artifacts, and Claude Cowork for developers and business teams.",
      domain: "AI & RAG",
    },
    {
      text: "Used Codex and ChatGPT alongside Claude tools to support implementation, documentation, and repeatable engineering workflows.",
      domain: "AI & RAG",
    },
    {
      text: "Architected and built core analytics data pipelines now relied upon as an upstream dependency across ~95% of platform services.",
      domain: "Data & Analytics",
    },
    {
      text: "Built multiple internal engineering and operational tools that reduced manual effort by 70–75%.",
      domain: "Integrations & Product",
    },
    {
      text: "Worked extensively across AWS services including Lambda, API Gateway, Step Functions, SES, CloudWatch, and Amazon ECR.",
      domain: "Cloud & Backend",
    },
    {
      text: "Containerized and configured Amazon ECR deployments for the core RAG service to ensure smoother, repeatable releases.",
      domain: "Cloud & Backend",
    },
    {
      text: "Worked on REST and GraphQL API development routed through Amazon API Gateway.",
      domain: "Cloud & Backend",
    },
    {
      text: "Helped establish Incident Management (ICM) and Root Cause Analysis (RCA) workflows with severity and escalation metrics; internal reporting estimated ~95% error capture and 70–80% faster issue resolution (measurement window and definitions not published).",
      domain: "Cloud & Backend",
    },
    {
      text: "Analyzed end-to-end frontend and backend bottlenecks, reducing latency and load times on critical pages from 5–6 seconds down to 2–3 seconds.",
      domain: "Cloud & Backend",
    },
    {
      text: "Created CloudWatch monitoring dashboards containing 20+ widgets for production health and operational visibility.",
      domain: "Cloud & Backend",
    },
    {
      text: "Built automated QA regression testing workflows handling 70–80% of verification checks automatically, saving substantial manual testing time.",
      domain: "Cloud & Backend",
    },
    {
      text: "Developed Retrieval-Augmented Generation (RAG) pipelines supporting document collections and files up to 25 MB.",
      domain: "AI & RAG",
    },
    {
      text: "Implemented vector search infrastructure using Amazon Bedrock embeddings and Pinecone, combining dense and sparse retrieval.",
      domain: "AI & RAG",
    },
    {
      text: "Integrated AI and structured document/web extraction services including LlamaParse and Firecrawl.",
      domain: "AI & RAG",
    },
    {
      text: "Introduced voice-based AI capabilities powered by AssemblyAI for the core chatbot service.",
      domain: "AI & RAG",
    },
    {
      text: "Introduced and contributed to an automated Pull Request review agent to catch security issues early and ship code faster.",
      domain: "AI & RAG",
    },
    {
      text: "Designed an AI-agent documentation automation pipeline generating SEO/AEO-ready docs with high-quality automated screenshots, cutting documentation time by 80–90%.",
      domain: "AI & RAG",
    },
    {
      text: "Designed and worked with 30+ DynamoDB tables and 30+ Amazon Redshift tables, including materialized views, stored procedures, CTEs, and analytical SQL workflows.",
      domain: "Data & Analytics",
    },
    {
      text: "Built analytics, reporting, monitoring, and business intelligence workflows supporting product and marketing decisions.",
      domain: "Data & Analytics",
    },
    {
      text: "Developed automated anomaly reporting pipelines using AWS Step Functions and SES, saving 10+ hours of manual work per week.",
      domain: "Data & Analytics",
    },
    {
      text: "Conducted A/B testing for traffic and performance analysis, and introduced Real User Monitoring (RUM) with Microsoft Clarity to diagnose ~90% of user drop-off points.",
      domain: "Data & Analytics",
    },
    {
      text: "Designed and integrated the end-to-end referral attribution system using Rewardful and Stripe payment gateways, and contributed to structuring ZipTier's subscription model.",
      domain: "Integrations & Product",
    },
    {
      text: "Engineered CRM synchronization and integrations involving HubSpot and Salesforce.",
      domain: "Integrations & Product",
    },
    {
      text: "Instrumented Core Web Vitals telemetry (INP, LCP) and optimized load performance across mobile, tablet, and desktop form factors.",
      domain: "Integrations & Product",
    },
    {
      text: "Configured SEO, AEO, and Google Search Console (GSC) automations, reducing manual intervention by ~70%.",
      domain: "Integrations & Product",
    },
    {
      text: "Contributed to product analytics, Google Analytics 4 instrumentation, and Google Ads conversion tracking.",
      domain: "Integrations & Product",
    },
  ] as ExperienceBullet[],
  stack: [
    "Python",
    "TypeScript",
    "Node.js",
    "React",
    "AWS Lambda",
    "API Gateway",
    "Step Functions",
    "Amazon ECR",
    "DynamoDB",
    "Amazon Redshift",
    "Amazon Bedrock",
    "Pinecone",
    "LlamaParse",
    "Firecrawl",
    "AssemblyAI",
    "Stripe",
    "Rewardful",
    "Apollo",
    "Gmail",
    "HubSpot",
    "Salesforce",
    "Microsoft Clarity",
    "GA4 & GSC",
    "GraphQL",
    "REST",
    "Claude Code",
    "Claude Cowork",
    "Claude Artifacts",
    "Claude Skills & Plugins",
    "Codex",
    "ChatGPT",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    summary: "Core languages used across backend services, data pipelines, and frontend interfaces.",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    id: "frontend",
    name: "Frontend",
    summary: "Building responsive interfaces wired cleanly to backend APIs and product telemetry.",
    items: [
      "React",
      "Modern JavaScript / TypeScript",
      "Full-stack application development",
      "API integration",
    ],
  },
  {
    id: "backend",
    name: "Backend",
    summary: "Event-driven serverless compute and typed API surfaces built for SaaS workloads.",
    items: [
      "Node.js",
      "AWS Lambda",
      "REST APIs",
      "GraphQL",
      "API Gateway",
      "Serverless architecture",
    ],
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    summary: "Production-focused LLM workflows, hybrid retrieval, and unstructured document parsing.",
    items: [
      "Generative AI",
      "LLM integrations",
      "Retrieval-Augmented Generation (RAG)",
      "Vector databases",
      "Embeddings",
      "Dense & sparse retrieval",
      "AI agents & automation",
      "Prompt engineering",
      "Document processing",
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    summary: "Orchestrating reliable workflows, container deployments, notifications, and observability on AWS.",
    items: [
      "AWS",
      "Lambda",
      "Step Functions",
      "Amazon ECR",
      "SES",
      "API Gateway",
      "CloudWatch",
    ],
  },
  {
    id: "databases",
    name: "Databases & Data Engineering",
    summary: "Transactional NoSQL modeling alongside analytical warehousing and vector indexing.",
    items: [
      "DynamoDB",
      "Amazon Redshift",
      "Pinecone",
      "SQL",
      "Data pipelines",
      "Analytics",
      "Materialized views",
      "Stored procedures",
    ],
  },
  {
    id: "tools",
    name: "Tools & Integrations",
    summary: "Building automations across sales tools, billing, AI assistants, and product analytics.",
    items: [
      "Git & GitHub",
      "Apollo",
      "Gmail",
      "Claude Code",
      "Claude Cowork",
      "Claude Artifacts",
      "Claude Skills & Plugins",
      "Codex",
      "ChatGPT",
      "Stripe",
      "Rewardful",
      "HubSpot",
      "Salesforce",
      "AssemblyAI",
      "LlamaParse",
      "Firecrawl",
      "Google Analytics 4",
      "Microsoft Clarity",
      "Google Search Console",
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "escalate-ai",
    name: "EscalateAI",
    subtitle: "Intelligent Workflows & AI-Driven Automation",
    description:
      "An AI-powered workflow automation project focused on intelligent routing, structured decision-making, and automated task escalation across operational pipelines.",
    stack: ["Python", "TypeScript", "LLM Workflows", "AI Agents", "REST APIs", "Cloud Automation"],
    githubUrl: "https://github.com/HarishSivakumar",
    repoHint: "github.com/HarishSivakumar",
    diagramType: "escalate-ai",
    caseStudy: {
      problem:
        "Operational and support workflows often stall when unstructured incoming signals require triage, context enrichment, and deterministic handoff rules.",
      architectureNotes: [
        "Separates probabilistic LLM classification/reasoning from deterministic routing and escalation policies.",
        "Structures tool execution and state transitions so automated actions remain auditable and recoverable.",
        "Designed around modular workflow stages that integrate cleanly with external webhooks, CRMs, and notification channels.",
      ],
      tradeoffs: [
        "Keep policy decisions deterministic after model classification to make routing predictable and easier to audit.",
        "Add a human review path for ambiguous cases, accepting some manual follow-up to avoid unsafe automatic escalation.",
      ],
      engineeringFocus: [
        "Structured prompt contracts and schema-validated outputs",
        "Stateful orchestration with clear human-in-the-loop escalation paths",
        "Composable API boundaries for downstream integrations",
      ],
      evaluation:
        "No benchmark figures or evaluation dataset are published for this project yet.",
    },
  },
  {
    id: "advanced-rag",
    name: "Advanced RAG for Production",
    subtitle: "Hybrid Retrieval, Document Processing & Grounded Synthesis",
    description:
      "An architectural exploration and implementation of production-oriented Retrieval-Augmented Generation — spanning complex document parsing, hybrid dense/sparse indexing, and reliable retrieval pipelines.",
    stack: [
      "Python",
      "RAG Architecture",
      "Embeddings",
      "Vector Search",
      "Dense & Sparse Retrieval",
      "Document Processing",
    ],
    githubUrl: "https://github.com/HarishSivakumar",
    repoHint: "github.com/HarishSivakumar",
    diagramType: "advanced-rag",
    caseStudy: {
      problem:
        "Naive vector-only RAG degrades on mixed-format documents, domain terminology, and multi-megabyte collections where semantic similarity alone misses exact matches.",
      architectureNotes: [
        "Parses structured and unstructured documents (tables, multi-page PDFs, web content) into metadata-rich chunks prior to indexing.",
        "Combines dense semantic embeddings with sparse lexical retrieval to preserve both conceptual recall and exact-term precision.",
        "Applies pre-generation context assembly and source attribution to keep responses grounded and inspectable.",
      ],
      tradeoffs: [
        "Hybrid retrieval adds indexing and relevance-tuning complexity in exchange for better coverage of both semantic questions and exact terms.",
        "Metadata-rich chunking improves filtering and traceability, while requiring more care during parsing and ingestion.",
      ],
      engineeringFocus: [
        "Layout-aware chunking & metadata filtering strategies",
        "Hybrid dense + sparse retrieval fusion",
        "Production reliability for large document payloads and citation traceability",
      ],
      evaluation:
        "No public retrieval benchmark, test-set results, or quality scores are available for this project yet.",
    },
  },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science Engineering",
  institution: "Bennett University",
  location: "Greater Noida, India",
  cgpa: "8.99 / 10",
  highlights: [
    "Completed core computer science coursework across algorithms, databases, distributed systems, and software engineering.",
    "Started industry work during college as an AI Engineering Intern at ZipTier before transitioning into a full-time engineering role.",
  ],
};

export const HONORS_AND_AWARDS: HonorItem[] = [
  {
    title: "Alumni Roundtable Panelist, Global AI Summit",
    issuerOrContext: "Bennett University",
    date: "Nov 2026",
    outcome: "Participated as a panelist in the alumni roundtable.",
  },
  {
    title: "Hack For Impact",
    issuerOrContext: "Issued by IIIT Delhi",
    date: "Mar 2025",
    outcome: "Built AI-based data preprocessing solution",
  },
  {
    title: "Flipkart GRiD 6.0 - Robotics Challenge",
    issuerOrContext: "Flipkart GRiD 6.0",
    date: "Sep 2024",
    association: "Associated with Bennett University",
    outcome: "Qualified Round 1",
    credentialUrl:
      "https://www.linkedin.com/in/harish2101/overlay/Honor/1361707645/treasury/?profileId=ACoAADuzwSgB7K98vBEH4F-8yCxjAH5-mp8ZRaA",
  },
  {
    title: "BU Smart India Hackathon",
    issuerOrContext: "Bennett University Internal Selection",
    date: "Sep 2023",
    association: "Associated with Bennett University",
    outcome: "Ranked 15th",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Certified SOC Analyst",
    issuer: "EC-Council",
    issued: "May 2025",
    credentialId: "ECC3649817052",
    credentialUrl: "https://aspen.eccouncil.org/Verify",
    category: "Security",
  },
  {
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    issued: "Apr 2025",
    credentialUrl: "https://www.hackerrank.com/certificates/iframe/ad60c15611f6",
    category: "Analytics & CS",
  },
  {
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI",
    issued: "Apr 2025",
    credentialUrl: "https://coursera.org/share/56f4dfcc3038f864493374004d048d18",
    category: "AI & ML",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    issued: "Mar 2025",
    credentialUrl:
      "https://www.linkedin.com/in/harish2101/overlay/Certifications/1031372006/treasury/?profileId=ACoAADuzwSgB7K98vBEH4F-8yCxjAH5-mp8ZRaA",
    category: "Analytics & CS",
  },
  {
    title: "Convolutional Neural Networks",
    issuer: "DeepLearning.AI",
    issued: "Jan 2025",
    credentialUrl: "https://coursera.org/share/e7042778e1a1ce45e65ad3c8190b819b",
    category: "AI & ML",
  },
  {
    title: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    issued: "Nov 2024",
    expires: "Expired Dec 2025",
    credentialId: "ECC1309462758",
    credentialUrl: "https://aspen.eccouncil.org/Verify",
    category: "Security",
  },
  {
    title:
      "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
    issuer: "DeepLearning.AI",
    issued: "Aug 2024",
    credentialUrl: "https://coursera.org/share/cb1a037705820c73c4ba1abb5b42b996",
    category: "AI & ML",
  },
  {
    title: "Introduction to Artificial Intelligence (AI)",
    issuer: "IBM",
    issued: "Aug 2024",
    credentialUrl: "https://coursera.org/share/f887076d6b969a698226e3bd444199a8",
    category: "AI & ML",
  },
  {
    title: "Probability & Statistics for Machine Learning & Data Science",
    issuer: "DeepLearning.AI",
    issued: "Oct 2023",
    category: "AI & ML",
  },
];
