/**
 * Single source of truth for all portfolio content.
 * Voice: plain, specific, first person. No slogans, no em or en dashes.
 */

export const site = {
  name: "Steven Asante-Poku Jnr",
  shortName: "Steven",
  initials: "SA",
  url: "https://stevenasante-poku.dev",
  title: "Steven Asante-Poku Jnr | Full-Stack Engineer, AI & Cloud Security",
  description:
    "Full-stack engineer in Accra building AI and cloud systems for financial services: regulatory assistants, fraud detection and real-time payment reconciliation on AWS.",
  location: "Accra, Ghana",
  timeZone: "Africa/Accra",
  email: "steventesla756@gmail.com",
  resume: "/resume.pdf",
  portrait: "/steven.jpg",
  socials: {
    github: "https://github.com/Steven256-debug",
    linkedin: "https://www.linkedin.com/in/steven-asante-poku-jnr",
  },
} as const;

export interface TechnicalInsight {
  architecture: string;
  security: string;
  impact: string;
}

export interface Project {
  slug: string;
  name: string;
  /** One line for cards. */
  summary: string;
  /** Longer description for the case-study sheet. */
  description: string;
  /** Short type label, e.g. "AI assistant", "Web app". */
  kind: string;
  category: "AI" | "Cloud" | "Web";
  tags: string[];
  repo: string;
  /** Live deployment; shown as the primary action. */
  liveUrl?: string;
  /**
   * Screenshot of the running interface, served from /public. Give replacements a new
   * file name: optimized images are cached by URL. Capture with `npm run shots`.
   */
  image?: string;
  imageAlt?: string;
  /**
   * Cards show a readable crop instead of the whole screen shrunk down: `zoom` enlarges the
   * screenshot toward `origin` (CSS transform-origin). The case study shows it in full.
   */
  crop?: { zoom: number; origin: string };
  metric?: { value: string; label: string };
  award?: string;
  insights?: TechnicalInsight;
}

/** Products running in production, shown as screenshot cards. */
export const featuredProjects: Project[] = [
  {
    slug: "complygh",
    name: "ComplyGH",
    summary: "An AI assistant that answers Bank of Ghana compliance questions and cites the directive it relied on.",
    description:
      "Agentic RAG assistant for financial institutions navigating Bank of Ghana directives. It retrieves the relevant supervisory guidance, answers in plain language and links every answer back to its source, turning compliance triage into a quick, checkable query.",
    kind: "AI assistant",
    category: "AI",
    tags: ["Agentic RAG", "LangChain", "Vector DB", "Next.js"],
    repo: "https://github.com/Steven256-debug/Agentic_RAG",
    liveUrl: "https://agentic-rag-drab.vercel.app/",
    image: "/projects/complygh-chat.jpg",
    imageAlt: "ComplyGH chat interface with suggested Bank of Ghana regulatory questions",
    crop: { zoom: 1.4, origin: "80% 45%" },
    insights: {
      architecture:
        "Multi-stage vector retrieval pipeline with LangChain orchestrating recursive document chunking across supervisory directives.",
      security:
        "Source-attributed grounded generation, so every answer traces back to Bank of Ghana regulatory text. Temporary chats are never written to history.",
      impact: "Turns manual compliance look-ups into sub-second semantic queries with verifiable citation links.",
    },
  },
  {
    slug: "omniguard",
    name: "OmniGuard MoMo AML",
    summary: "Real-time anti-money-laundering detection for mobile money, from transaction stream to analyst triage.",
    description:
      "Serverless AML pipeline that scores mobile money transactions as they arrive, links accounts into syndicate networks and routes only the uncertain cases to analysts. Built with Amazon SageMaker, Neptune graph analytics and AWS Entity Resolution.",
    kind: "Cloud platform",
    category: "Cloud",
    tags: ["SageMaker", "Neptune", "Entity Resolution", "React"],
    repo: "https://github.com/Steven256-debug/omniguard-momo-aml",
    liveUrl: "https://d2fui87kr2y14y.cloudfront.net/",
    image: "/projects/omniguard-dashboard.jpg",
    imageAlt: "OmniGuard regional analytics dashboard with 24-hour transaction stream and anomaly detection",
    crop: { zoom: 1.12, origin: "50% 0%" },
    metric: { value: "93.5%", label: "of alert triage automated" },
    insights: {
      architecture:
        "SageMaker inference combined with Amazon Neptune graph analytics to detect circular fund routing and mule accounts.",
      security: "IAM-scoped ingestion pipeline with Amazon Macie protecting customer PII in cloud data stores.",
      impact: "Automated 93.5% of high-volume triage alerts through a three-tier statistical confidence engine.",
    },
  },
  {
    slug: "omnisync",
    name: "OmniSync MoMo",
    summary: "Reconciles mobile money payments across MTN, Telecel and AT in real time, replacing settlement spreadsheets.",
    description:
      "Event-driven serverless ledger that ingests payment webhooks from MTN, Telecel and AT, verifies them and keeps a single reconciled balance per network. Merchants see a live feed and per-network totals instead of reconciling spreadsheets at the end of the day.",
    kind: "Web app",
    category: "Cloud",
    tags: ["AWS Lambda", "DynamoDB", "Event-driven", "React"],
    repo: "https://github.com/Steven256-debug/omnisync-momo-reconciliation",
    liveUrl: "https://main.djmgbhm1efqjx.amplifyapp.com/",
    image: "/projects/omnisync-dashboard.jpg",
    imageAlt: "OmniSync dashboard showing per-network mobile money volumes and a real-time feed",
    insights: {
      architecture:
        "Event-driven services connecting MTN, Telecel and AT webhooks into DynamoDB with transactional idempotency.",
      security: "HMAC SHA-256 webhook validation and AWS Secrets Manager key rotation protecting payment payloads.",
      impact: "Eliminated manual spreadsheet settlement runs, keeping balances in step across networks in real time.",
    },
  },
  {
    slug: "nexus-pos",
    name: "Nexus POS",
    summary: "Point of sale and inventory system with branch-level revenue, sales history and low-stock alerts.",
    description:
      "Retail transaction and inventory engine for synchronized stock management. Staff sell from a dedicated POS terminal while managers track the day's revenue, transactions, active products and items that need reordering.",
    kind: "Web app",
    category: "Web",
    tags: ["PostgreSQL", "Inventory", "Point of sale", "Dashboards"],
    repo: "https://github.com/Steven256-debug/Nexus_POS",
    liveUrl: "https://nexus-pos-khaki.vercel.app/",
    image: "/projects/nexus-pos-dashboard.jpg",
    imageAlt: "Nexus POS admin dashboard with revenue, transactions, active products and low stock alerts",
  },
  {
    slug: "messiah-montessori",
    name: "Messiah Montessori School",
    summary: "Website and admissions front door for a creche to JHS day and boarding school in Manso-Antoakrom.",
    description:
      "Full-stack institutional platform for Messiah Montessori School: the public website for programs, admissions, news and campus tours, plus the tools behind it for coordinating academic records and administration.",
    kind: "Website",
    category: "Web",
    tags: ["Full-stack", "CMS", "Database"],
    repo: "https://github.com/Steven256-debug/Messiah-Montessori-School",
    liveUrl: "https://www.messiahmontessorigh.com/",
    image: "/projects/messiah-montessori-home.jpg",
    imageAlt: "Messiah Montessori School website homepage",
    crop: { zoom: 1.25, origin: "50% 55%" },
  },
];

/** Research, models and earlier builds, shown as a compact list. */
export const otherProjects: Project[] = [
  {
    slug: "medichain",
    name: "MediChain",
    summary: "AI health records on Amazon Bedrock with Cognito access control and encrypted storage.",
    description:
      "Co-engineered an AI-powered health records system on Cognito, DynamoDB, Lambda and Amazon Bedrock foundation models.",
    kind: "Hackathon",
    category: "AI",
    tags: ["Bedrock", "Cognito", "DynamoDB"],
    repo: "https://github.com/Steven256-debug",
    award: "3rd place, AWS GenAI Hackathon",
  },
  {
    slug: "fraud-detection",
    name: "Credit Card Fraud Detection",
    summary: "Classifier for fraudulent transactions on a heavily imbalanced dataset.",
    description: "Classification model identifying fraudulent transactions on heavily imbalanced datasets.",
    kind: "ML model",
    category: "AI",
    tags: ["Python", "Scikit-learn"],
    repo: "https://github.com/Steven256-debug/Credit-card-fraud-detection",
  },
  {
    slug: "diabetes-risk",
    name: "Diabetes Risk Classification",
    summary: "Predicts clinical risk from patient health metrics.",
    description: "Diagnostic classifier evaluating patient health metrics to forecast clinical risk factors.",
    kind: "ML model",
    category: "AI",
    tags: ["Python", "Healthcare"],
    repo: "https://github.com/Steven256-debug/Diabetes-Classification.",
  },
  {
    slug: "pulse-check",
    name: "Pulse Check Health API",
    summary: "Low-latency health and telemetry endpoint for backend services.",
    description: "Telemetry and diagnostic microservice designed for low-latency backend health evaluation.",
    kind: "API",
    category: "Web",
    tags: ["Python", "API design"],
    repo: "https://github.com/Steven256-debug/Pulse-Check-API",
  },
  {
    slug: "housing-estimator",
    name: "California Housing Estimator",
    summary: "Regression model for median house values from demographic and geographic features.",
    description: "Regression modeling predicting median housing values across demographic and geographic features.",
    kind: "ML model",
    category: "AI",
    tags: ["Python", "Regression"],
    repo: "https://github.com/Steven256-debug",
  },
];

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  detail: string;
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Research Assistant, AI & Knowledge Systems",
    organization: "Institutional research project",
    period: "2024 to present",
    detail: "Building RAG-based knowledge retrieval systems and improving citation accuracy through systematic index optimization.",
    tags: ["RAG", "Vector search", "Evaluation"],
  },
  {
    role: "Cybersecurity Analyst Intern",
    organization: "DATACOM",
    period: "Nov 2023 to Jan 2025",
    detail: "Ran simulated risk assessments and APT breach investigations aligned with NIST cybersecurity guidelines.",
    tags: ["NIST", "APT analysis", "Risk"],
  },
  {
    role: "AI Developer, Academic Performance Analytics",
    organization: "University project",
    period: "2023 to 2024",
    detail: "Trained predictive models that flag students who need support early, from academic progression indicators.",
    tags: ["Predictive ML", "Analytics"],
  },
  {
    role: "IT Infrastructure Support Specialist",
    organization: "Amansie West Rural Bank PLC",
    period: "Jun 2023 to Sep 2023",
    detail: "Maintained core banking hardware and workstation security, and tightened disaster recovery and ticket resolution.",
    tags: ["Banking IT", "Disaster recovery", "Endpoint security"],
  },
];

export type CompetencyIcon = "cpu" | "cloud" | "shield" | "terminal";

export interface Competency {
  icon: CompetencyIcon;
  title: string;
  desc: string;
  tools: string[];
}

export const competencies: Competency[] = [
  {
    icon: "cpu",
    title: "Applied AI",
    desc: "Retrieval-augmented generation, anomaly detection and classification models, taken from notebook to a product people use.",
    tools: ["Python", "LangChain", "Scikit-learn", "Vector DBs"],
  },
  {
    icon: "cloud",
    title: "Cloud architecture",
    desc: "Event-driven, serverless systems on AWS that stay fast and cheap at low volume and hold up at high volume.",
    tools: ["Lambda", "DynamoDB", "SageMaker", "Neptune"],
  },
  {
    icon: "shield",
    title: "Security",
    desc: "Threat assessment, breach investigation and NIST-aligned controls, applied to the systems I build from the start.",
    tools: ["NIST CSF", "Amazon Macie", "IAM", "Threat triage"],
  },
  {
    icon: "terminal",
    title: "Full-stack engineering",
    desc: "Accessible React and Next.js interfaces, typed APIs, careful data models and automated deployment.",
    tools: ["TypeScript", "Next.js", "Node.js", "PostgreSQL"],
  },
];

export const education = {
  name: "BSc Information Technology",
  status: "Completed",
  focus: "Software engineering, applied machine learning, cloud systems and information security.",
};

export interface Certification {
  name: string;
  issuer: string;
  /** Issue date, when known. */
  date?: string;
  /** Credential type, e.g. "Specialization". */
  detail?: string;
}

export const certifications: Certification[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Aug 2026" },
  { name: "Google Cybersecurity", issuer: "Google", detail: "Professional certificate" },
  { name: "Application of Data Science", issuer: "The University of Tokyo", detail: "Specialization" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Nov 2024" },
  { name: "Dark Web Operations & Analysis", issuer: "Security Blue Team", date: "Nov 2024" },
  { name: "Cybersecurity Virtual Internship", issuer: "DATACOM", detail: "APT analysis" },
];

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
] as const;

export const stats = [
  { value: 93.5, decimals: 1, suffix: "%", label: "of AML alert triage automated" },
  { value: featuredProjects.filter((p) => p.liveUrl).length, decimals: 0, suffix: "", label: "products in production" },
  { value: certifications.length, decimals: 0, suffix: "", label: "professional certifications" },
  { value: 3, decimals: 0, suffix: "rd", label: "place, AWS GenAI Hackathon" },
] as const;
