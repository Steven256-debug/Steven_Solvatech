/**
 * Single source of truth for all portfolio content.
 * Copy rule: no em or en dashes in visible wording.
 */

export const site = {
  name: "Steven Asante-Poku Jnr",
  shortName: "Steven",
  initials: "SA",
  url: "https://stevenasante-poku.dev",
  title: "Steven Asante-Poku Jnr | Full-Stack Developer, ML & Cybersecurity Engineer",
  description:
    "Full-Stack, Cloud & AI Solutions Developer blending applied machine learning, hands-on AWS architecture, and cybersecurity fundamentals.",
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
  id: string;
  name: string;
  description: string;
  tags: string[];
  repo: string;
  metric?: string;
  category: "AI" | "Cloud" | "Security" | "Web";
  /** Short label shown on the card, e.g. "Web App", "API". */
  kind: string;
  /**
   * Screenshot of the running interface, served from /public (e.g. "/projects/complygh-chat.jpg").
   * Without one, the card shows a generated cover. Create images with `npm run shots`.
   */
  image?: string;
  imageAlt?: string;
  /** Live deployment. When set the card reads "Live Platform" and "View Project" opens this URL. */
  liveUrl?: string;
  insights?: TechnicalInsight;
}

export const flagshipProjects: Project[] = [
  {
    id: "01",
    kind: "AI Platform",
    image: "/projects/complygh-chat.jpg",
    imageAlt: "ComplyGH chat interface with suggested Bank of Ghana regulatory questions",
    liveUrl: "https://agentic-rag-drab.vercel.app/",
    name: "ComplyGH",
    category: "AI",
    description:
      "Agentic RAG assistant engineered for financial institutions navigating Bank of Ghana directives. Synthesizes supervisory guidelines through vector retrieval to automate compliance triage.",
    tags: ["Agentic RAG", "LangChain", "Vector DB", "FinTech"],
    repo: "https://github.com/Steven256-debug/Agentic_RAG",
    metric: "Autonomous RegTech AI",
    insights: {
      architecture:
        "Multi-stage vector retrieval pipeline with LangChain orchestrating recursive document chunking across supervisory directives.",
      security:
        "Source-attributed grounded generation, so every answer traces back to Bank of Ghana regulatory text.",
      impact:
        "Turned manual compliance audit checks into sub-second semantic queries with verifiable citation links.",
    },
  },
  {
    id: "02",
    kind: "Cloud Pipeline",
    image: "/projects/omniguard-dashboard.jpg",
    imageAlt: "OmniGuard regional analytics dashboard with 24-hour transaction stream and anomaly detection",
    liveUrl: "https://d2fui87kr2y14y.cloudfront.net/",
    name: "OmniGuard MoMo AML",
    category: "Cloud",
    description:
      "Serverless anti-money-laundering pipeline built with Amazon SageMaker, Neptune graph analytics, and AWS Entity Resolution to uncover mule rings in real time.",
    tags: ["SageMaker", "Neptune Graph", "Machine Learning", "Fraud Detection"],
    repo: "https://github.com/Steven256-debug/omniguard-momo-aml",
    metric: "93.5% alert automation",
    insights: {
      architecture:
        "SageMaker inference combined with Amazon Neptune graph analytics to detect circular fund routing and mule accounts.",
      security:
        "IAM-scoped ingestion pipeline with Amazon Macie protecting customer PII in cloud data stores.",
      impact:
        "Automated 93.5% of high-volume triage alerts through a three-tier statistical confidence engine.",
    },
  },
  {
    id: "03",
    kind: "Web App",
    image: "/projects/omnisync-dashboard.jpg",
    imageAlt: "OmniSync dashboard showing per-network mobile money volumes and a real-time feed",
    liveUrl: "https://main.djmgbhm1efqjx.amplifyapp.com/",
    name: "OmniSync MoMo Reconciliation",
    category: "Cloud",
    description:
      "Event-driven serverless ledger reconciling mobile money payments across MTN, Telecel, and AT in real time. Replaced manual settlement spreadsheets with an HMAC-verified pipeline.",
    tags: ["AWS Lambda", "DynamoDB", "Event-Driven", "React"],
    repo: "https://github.com/Steven256-debug/omnisync-momo-reconciliation",
    metric: "Real-time unified ledger",
    insights: {
      architecture:
        "Event-driven services connecting MTN, Telecel, and AT webhooks into DynamoDB with transactional idempotency.",
      security:
        "HMAC SHA-256 webhook validation and AWS Secrets Manager key rotation protecting payment payloads.",
      impact:
        "Eliminated manual spreadsheet settlement runs, achieving real-time balance parity across networks.",
    },
  },
  {
    id: "04",
    kind: "AI Platform",
    name: "MediChain",
    category: "AI",
    description:
      "Third place at the AWS GenAI Hackathon. Co-engineered an AI-powered health records system on Cognito, DynamoDB, Lambda, and Amazon Bedrock foundation models.",
    tags: ["AWS Bedrock", "GenAI", "HealthTech", "Award Winner"],
    repo: "https://github.com/Steven256-debug",
    metric: "3rd place, AWS Hackathon",
    insights: {
      architecture:
        "Bedrock generative pipeline orchestrating health summary extraction from clinical records via Lambda workers.",
      security:
        "Cognito role-based access control with AES-256 encrypted DynamoDB tables for patient record privacy.",
      impact:
        "Awarded 3rd place at the AWS GenAI Hackathon for rapid, privacy-conscious diagnostic assistance.",
    },
  },
];

export const archiveProjects: Project[] = [
  {
    id: "05",
    kind: "ML Model",
    name: "Credit Card Fraud Detection",
    category: "AI",
    description: "Classification model identifying fraudulent transactions on heavily imbalanced datasets.",
    tags: ["Python", "Pandas", "Scikit-learn"],
    repo: "https://github.com/Steven256-debug/Credit-card-fraud-detection",
  },
  {
    id: "06",
    kind: "ML Model",
    name: "Diabetes Risk Classification",
    category: "AI",
    description: "Diagnostic classifier evaluating patient health metrics to forecast clinical risk factors.",
    tags: ["Machine Learning", "Healthcare", "Python"],
    repo: "https://github.com/Steven256-debug/Diabetes-Classification.",
  },
  {
    id: "07",
    kind: "ML Model",
    name: "California Housing Estimator",
    category: "AI",
    description: "Regression modeling predicting median housing values across demographic and geographic features.",
    tags: ["Python", "Scikit-learn", "Regression"],
    repo: "https://github.com/Steven256-debug",
  },
  {
    id: "08",
    kind: "API",
    name: "Pulse Check Health API",
    category: "Web",
    description: "Telemetry and diagnostic microservice designed for low-latency backend health evaluation.",
    tags: ["API Design", "Backend", "Python"],
    repo: "https://github.com/Steven256-debug/Pulse-Check-API",
  },
  {
    id: "09",
    kind: "Web App",
    image: "/projects/messiah-montessori-home.jpg",
    imageAlt: "Messiah Montessori School website homepage",
    liveUrl: "https://www.messiahmontessorigh.com/",
    name: "Messiah Montessori Portal",
    category: "Web",
    description: "Full-stack institutional platform coordinating academic records and administration.",
    tags: ["Full-Stack", "Web", "Database"],
    repo: "https://github.com/Steven256-debug/Messiah-Montessori-School",
  },
  {
    id: "10",
    kind: "Web App",
    image: "/projects/nexus-pos-dashboard.jpg",
    imageAlt: "Nexus POS admin dashboard with revenue, transactions, active products and low stock alerts",
    liveUrl: "https://nexus-pos-khaki.vercel.app/",
    name: "Nexus Point of Sale",
    category: "Web",
    description: "Retail transaction and inventory engine engineered for synchronized stock management.",
    tags: ["Software Engineering", "PostgreSQL", "Systems"],
    repo: "https://github.com/Steven256-debug/Nexus_POS",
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
    organization: "Institutional Research Project",
    period: "2024 to Present",
    detail:
      "Developed RAG-based knowledge retrieval architectures, boosting citation accuracy through systematic index optimization.",
    tags: ["RAG", "Vector Search", "Evaluation"],
  },
  {
    role: "Cybersecurity Analyst Intern",
    organization: "DATACOM",
    period: "Nov 2023 to Jan 2025",
    detail:
      "Conducted simulated risk assessments and APT breach investigations aligned with NIST cybersecurity guidelines.",
    tags: ["NIST", "APT Analysis", "Risk"],
  },
  {
    role: "AI Developer, Academic Performance Analytics",
    organization: "University Project",
    period: "2023 to 2024",
    detail:
      "Trained predictive student analytics models to identify academic progression indicators and remediation alerts.",
    tags: ["Predictive ML", "Analytics"],
  },
  {
    role: "IT Infrastructure Support Specialist",
    organization: "Amansie West Rural Bank PLC",
    period: "Jun 2023 to Sep 2023",
    detail:
      "Maintained core banking hardware and workstation security, refining disaster recovery protocols and ticket resolution.",
    tags: ["Banking IT", "DR", "Endpoint Security"],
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
    title: "Machine Learning & AI",
    desc: "Retrieval-Augmented Generation, explainable AI, anomaly detection, and classification pipelines built for production.",
    tools: ["Python", "Scikit-learn", "Pandas", "LangChain", "Vector DB"],
  },
  {
    icon: "cloud",
    title: "Cloud Architecture",
    desc: "Resilient event-driven systems on AWS with serverless functions, graph databases, and managed ML endpoints.",
    tools: ["Lambda", "SageMaker", "DynamoDB", "Neptune", "API Gateway"],
  },
  {
    icon: "shield",
    title: "Cybersecurity & Defense",
    desc: "Threat surface assessment, APT breach reconstruction, dark web monitoring, and NIST framework alignment.",
    tools: ["NIST", "Amazon Macie", "Blue Team", "Threat Triage"],
  },
  {
    icon: "terminal",
    title: "Full-Stack Engineering",
    desc: "Accessible Next.js interfaces, type-safe API layers, careful schema design, and automated delivery pipelines.",
    tools: ["React", "Next.js", "TypeScript", "Node.js", "SQL", "CI/CD"],
  },
];

export const education = {
  name: "BSc Information Technology",
  status: "Completed",
  focus: "Software Engineering, Applied Machine Learning, Cloud Systems & Information Security",
};

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}

export const certifications: Certification[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Aug 2026" },
  { name: "Google Cybersecurity Professional", issuer: "Google", date: "Professional" },
  { name: "Application of Data Science", issuer: "The University of Tokyo", date: "Specialization" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Nov 2024" },
  { name: "Dark Web Operations & Analysis", issuer: "Security Blue Team", date: "Nov 2024" },
  { name: "Cybersecurity Virtual Internship", issuer: "DATACOM", date: "APT Analysis" },
];

export const rotatingRoles = [
  "Full-Stack Engineering",
  "Machine Learning & AI",
  "Agentic RAG & RegTech",
  "Cybersecurity",
  "Cloud Architecture",
];

export const techStack = [
  "Python",
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "AWS Lambda",
  "SageMaker",
  "Bedrock",
  "DynamoDB",
  "Neptune",
  "LangChain",
  "Vector DB",
  "Scikit-learn",
  "Pandas",
  "PostgreSQL",
  "NIST CSF",
  "Amazon Macie",
  "CI/CD",
];

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "experience", label: "Experience" },
  { id: "credentials", label: "Credentials" },
] as const;

export const stats = [
  { value: 93.5, decimals: 1, suffix: "%", label: "Alert triage automated" },
  { value: flagshipProjects.length + archiveProjects.length, decimals: 0, suffix: "", label: "Systems shipped" },
  { value: certifications.length, decimals: 0, suffix: "", label: "Certifications" },
  { value: 3, decimals: 0, suffix: "rd", label: "AWS GenAI Hackathon" },
] as const;
