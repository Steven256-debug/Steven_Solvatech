"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence, type Variants } from "framer-motion";
import ContactModal from "@/components/ContactModal";
import {
  Shield,
  Cloud,
  Cpu,
  Terminal,
  ExternalLink,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  ChevronDown,
  Send,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

/* ─── DATA (ALL WORDS CHECKED: ZERO EM-DASHES / EN-DASHES) ─── */
interface TechnicalInsight {
  architecture: string;
  security: string;
  impact: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  repo: string;
  metric?: string;
  highlight?: boolean;
  insights?: TechnicalInsight;
}

const flagshipProjects: Project[] = [
  {
    id: "01",
    name: "ComplyGH (Agentic RAG)",
    description:
      "Intelligent regulatory analysis assistant engineered for financial institutions navigating Bank of Ghana directives. Synthesizes supervisory guidelines through vector retrieval to automate compliance triage.",
    tags: ["Agentic RAG", "Bank of Ghana", "LangChain", "Vector DB", "FinTech"],
    repo: "https://github.com/Steven256-debug/Agentic_RAG",
    metric: "Autonomous RegTech AI",
    highlight: true,
    insights: {
      architecture:
        "Multi-stage vector retrieval pipeline with LangChain orchestrating recursive document chunking across supervisory directives.",
      security:
        "Source-attributed grounded generation ensuring zero hallucinations against Bank of Ghana regulatory policy.",
      impact:
        "Automated manual compliance audit checks into sub-second semantic queries with verifiable citation links.",
    },
  },
  {
    id: "02",
    name: "OmniGuard MoMo AML",
    description:
      "Serverless anti-money-laundering detection pipeline built with Amazon SageMaker, Neptune graph analytics, and AWS Entity Resolution to uncover mule rings in real time. Automated 93.5% of alert triage via a three-tier confidence engine.",
    tags: ["AWS SageMaker", "Neptune Graph", "Machine Learning", "Fraud Detection"],
    repo: "https://github.com/Steven256-debug/omniguard-momo-aml",
    metric: "93.5% Alert Automation",
    highlight: true,
    insights: {
      architecture:
        "AWS SageMaker inference cluster combined with Amazon Neptune graph analytics to detect circular fund routing and mule accounts.",
      security:
        "Real-time IAM-scoped ingestion pipeline with Amazon Macie protecting customer PII in cloud data stores.",
      impact:
        "Automated 93.5% of high-volume triage alerts through a three-tier statistical confidence engine.",
    },
  },
  {
    id: "03",
    name: "OmniSync MoMo Reconciliation Engine",
    description:
      "Event-driven serverless ledger reconciling mobile money payments across MTN, Telecel, and AT in real time. Replaced manual settlement spreadsheets with an automated HMAC-verified transaction pipeline.",
    tags: ["AWS Lambda", "DynamoDB", "Event-Driven Architecture", "React"],
    repo: "https://github.com/Steven256-debug/omnisync-momo-reconciliation",
    metric: "Real-Time Unified Ledger",
    highlight: true,
    insights: {
      architecture:
        "Event-driven microservices architecture connecting MTN, Telecel, and AT webhooks into DynamoDB with transactional idempotency.",
      security:
        "HMAC SHA-256 webhook validation and AWS Secrets Manager key rotation protecting payment payloads.",
      impact:
        "Eliminated manual spreadsheet settlement runs, achieving real-time balance parity across multi-network channels.",
    },
  },
  {
    id: "04",
    name: "MediChain Platform",
    description:
      "Third place winner at AWS GenAI Hackathon. Co-engineered an AI-powered health records system handling secure AWS infrastructure with Cognito, DynamoDB, Lambda, and Amazon Bedrock foundation models.",
    tags: ["AWS Bedrock", "GenAI", "HealthTech", "Award Winner"],
    repo: "https://github.com/Steven256-debug",
    metric: "3rd Place (AWS Hackathon)",
    highlight: true,
    insights: {
      architecture:
        "AWS Bedrock generative pipeline orchestrating health summary extraction from clinical records via Lambda serverless workers.",
      security:
        "AWS Cognito role-based access control (RBAC) with AES-256 encrypted DynamoDB tables for patient record privacy.",
      impact:
        "Awarded 3rd Place at the AWS GenAI Hackathon for rapid, privacy-compliant diagnostic assistance.",
    },
  },
];

const archiveProjects: Project[] = [
  {
    id: "05",
    name: "Credit Card Fraud Detection",
    description: "Machine learning classification model identifying fraudulent transactions on heavily imbalanced datasets.",
    tags: ["Python", "Pandas", "Scikit-learn"],
    repo: "https://github.com/Steven256-debug/Credit-card-fraud-detection",
  },
  {
    id: "06",
    name: "Diabetes Risk Classification",
    description: "Diagnostic ML classifier evaluating patient health metrics to forecast clinical risk factors.",
    tags: ["Machine Learning", "Healthcare", "Python"],
    repo: "https://github.com/Steven256-debug/Diabetes-Classification.",
  },
  {
    id: "07",
    name: "California Housing Price Estimator",
    description: "Regression modeling predicting median housing valuations across demographic and geographic features.",
    tags: ["Python", "Scikit-learn", "Regression"],
    repo: "https://github.com/Steven256-debug",
  },
  {
    id: "08",
    name: "Pulse Check Health API",
    description: "Telemetry and diagnostic microservice designed for low-latency backend health evaluation.",
    tags: ["API Architecture", "Backend Systems", "Python"],
    repo: "https://github.com/Steven256-debug/Pulse-Check-API",
  },
  {
    id: "09",
    name: "Messiah Montessori School Portal",
    description: "Full-stack institutional management platform coordinating academic records and administration.",
    tags: ["Full-Stack", "Web Development", "Database"],
    repo: "https://github.com/Steven256-debug/Messiah-Montessori-School",
  },
  {
    id: "10",
    name: "Nexus Point of Sale Engine",
    description: "Retail transaction and inventory engine engineered for synchronized stock management.",
    tags: ["Software Engineering", "PostgreSQL", "Systems"],
    repo: "https://github.com/Steven256-debug/Nexus_POS",
  },
];

const experienceItems = [
  {
    index: "01",
    role: "Research Assistant, AI & Knowledge Systems",
    organization: "Institutional Research Project",
    period: "2024 to Present",
    detail: "Developed RAG-based knowledge retrieval architectures, boosting citation accuracy through systematic index optimization.",
  },
  {
    index: "02",
    role: "Cybersecurity Analyst Intern",
    organization: "DATACOM",
    period: "Nov 2023 to Jan 2025",
    detail: "Conducted simulated risk assessments and APT breach investigations aligned with NIST cybersecurity guidelines.",
  },
  {
    index: "03",
    role: "AI Developer, Academic Performance Analytics",
    organization: "University Project",
    period: "2023 to 2024",
    detail: "Trained predictive student analytics models to identify academic progression indicators and remediation alerts.",
  },
  {
    index: "04",
    role: "IT Infrastructure Support Specialist",
    organization: "Amansie West Rural Bank PLC",
    period: "June 2023 to Sept 2023",
    detail: "Maintained core banking hardware and workstation security, refining disaster recovery protocols and ticket resolution.",
  },
];

const competencies = [
  {
    icon: Cpu,
    title: "Machine Learning & AI",
    desc: "Retrieval-Augmented Generation (RAG), Explainable AI (XAI), anomaly detection, and classification pipelines in production.",
    tools: ["Python", "Scikit-learn", "Pandas", "LangChain", "Vector DB"],
  },
  {
    icon: Cloud,
    title: "Cloud Architecture (AWS)",
    desc: "Designing resilient event-driven architectures with serverless functions, graph databases, and managed machine learning endpoints.",
    tools: ["AWS Lambda", "SageMaker", "DynamoDB", "Neptune", "API Gateway"],
  },
  {
    icon: Shield,
    title: "Cybersecurity & Defense",
    desc: "Threat surface assessment, APT breach reconstruction, Dark Web operational monitoring, and NIST framework alignment.",
    tools: ["NIST Framework", "Amazon Macie", "Blue Team Analysis", "Threat Triage"],
  },
  {
    icon: Terminal,
    title: "Full-Stack Web Engineering",
    desc: "Building accessible Next.js interfaces, type-safe API layers, database schema designs, and automated deployment pipelines.",
    tools: ["React", "Next.js", "TypeScript", "Node.js", "SQL", "CI/CD"],
  },
];

const credentials = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Aug 2026" },
  { name: "Google Certified Cybersecurity Professional", issuer: "Google", date: "Professional" },
  { name: "Application of Data Science", issuer: "The University of Tokyo", date: "Specialization" },
  { name: "BSc Information Technology", issuer: "IT Graduate", date: "Degree Program" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", date: "Nov 2024" },
  { name: "Dark Web Operations & Analysis", issuer: "Security Blue Team", date: "Nov 2024" },
  { name: "Cybersecurity Virtual Internship (APT Analysis)", issuer: "DATACOM", date: "Accredited" },
];

const rotatingRoles = [
  "Full-Stack Software Engineer",
  "Machine Learning & AI Architect",
  "Agentic RAG & RegTech Developer",
  "Cybersecurity & Threat Analyst",
  "AWS & Google Certified Engineer",
];

/* ─── FULL-BLEED VANTAGE POINT-CLOUD SIGNATURE CANVAS ─── */
function FullBleedPointCloud() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    // Generate volumetric spatial points across full screen coordinates
    const POINT_COUNT = 850;
    const points: { x: number; y: number; z: number; intensity: number }[] = [];

    for (let i = 0; i < POINT_COUNT; i++) {
      const u = Math.random() * 2 - 1;
      const v = Math.random() * 2 - 1;
      const r = Math.sqrt(u * u + v * v);
      if (r > 1) continue;
      const x = u * 480;
      const z = v * 420;
      const y = Math.sin(x * 0.012) * Math.cos(z * 0.012) * 44 + Math.sin(r * 5) * 18;
      points.push({ x, y, z, intensity: (y + 60) / 120 });
    }

    let angle = 0;
    let sweepAngle = 0;
    let mouseTiltX = 0;
    let mouseTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      mouseTiltX = (e.clientX - halfW) * 0.00015;
      mouseTiltY = (e.clientY - halfH) * 0.00015;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Smooth mouse parallax interpolation
      currentTiltX += (mouseTiltX - currentTiltX) * 0.05;
      currentTiltY += (mouseTiltY - currentTiltY) * 0.05;

      // Optical focal center: slightly to the right for balance
      const cx = w > 1024 ? w * 0.62 : w * 0.5;
      const cy = h * 0.52;

      const totalAngle = angle + currentTiltX;
      const cosA = Math.cos(totalAngle);
      const sinA = Math.sin(totalAngle);

      // Sweeping radar scan illumination
      const sweepRadius = Math.min(w, h) * 0.48;
      const sweepX = cx + Math.cos(sweepAngle) * sweepRadius;
      const sweepY = cy + Math.sin(sweepAngle) * (sweepRadius * 0.35);
      const grad = ctx.createRadialGradient(cx, cy, 20, sweepX, sweepY, sweepRadius * 1.1);
      grad.addColorStop(0, "rgba(227, 255, 100, 0.06)");
      grad.addColorStop(1, "rgba(227, 255, 100, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, sweepRadius, 0, Math.PI * 2);
      ctx.fill();

      // Project points with perspective
      const projected = points.map((p) => {
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        const ry = p.y * (0.85 + currentTiltY) - rz * 0.32;
        const depth = rz + 460;
        const scale = 420 / Math.max(depth, 60);
        return {
          sx: cx + rx * scale,
          sy: cy + ry * scale,
          depth,
          intensity: p.intensity,
        };
      });

      projected.sort((a, b) => b.depth - a.depth);

      for (const p of projected) {
        const alpha = Math.max(0.12, Math.min(0.88, (p.depth - 60) / 520));
        if (p.intensity > 0.78) {
          ctx.fillStyle = `rgba(227, 255, 100, ${alpha * 0.95})`;
          ctx.fillRect(p.sx - 1.25, p.sy - 1.25, 2.5, 2.5);
        } else if (p.intensity > 0.42) {
          ctx.fillStyle = `rgba(180, 195, 215, ${alpha * 0.72})`;
          ctx.fillRect(p.sx - 1, p.sy - 1, 2, 2);
        } else {
          ctx.fillStyle = `rgba(90, 110, 135, ${alpha * 0.45})`;
          ctx.fillRect(p.sx - 0.75, p.sy - 0.75, 1.5, 1.5);
        }
      }

      // Continuous non-stop rotation and radar sweep
      angle += 0.003;
      sweepAngle += 0.009;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="w-full h-full block opacity-75"
        aria-label="3D terrain point cloud telemetry visualization"
      />
      {/* Horizontal contrast gradient: guarantees 100% text readability on the left */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-paper)] via-[var(--color-paper)]/75 to-transparent pointer-events-none" />
      {/* Vertical fade to bottom border */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-paper)] via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

/* ─── ANIMATION VARIANTS ─── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: custom * 0.08,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Dropdown contact form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    subject: "",
    message: "",
  });

  const shouldReduceMotion = useReducedMotion();

  const toggleInsight = (id: string) => {
    setExpandedInsight((prev) => (prev === id ? null : id));
  };

  // Dynamic rotating role display
  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  const copyEmail = () => {
    navigator.clipboard.writeText("steventesla756@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const openContactForm = () => {
    setIsFormOpen(true);
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      document.getElementById("contact-name")?.focus();
    }, 450);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("Please complete your name, email, and message.");
      setFormStatus("error");
      return;
    }

    setFormStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && (result.success || !result.error)) {
        setFormStatus("success");
        setFormData({ name: "", email: "", organization: "", subject: "", message: "" });
      } else {
        setErrorMessage(
          result.error || "Unable to dispatch message directly. Please use the copy email button."
        );
        setFormStatus("error");
      }
    } catch {
      setErrorMessage(
        "Network error occurred. Please check your connection or copy the email directly."
      );
      setFormStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] selection:bg-[var(--color-accent)] selection:text-[var(--color-accent-ink)]">
      {/* ─── TOP NAVIGATION ─── */}
      <header className="sticky top-0 z-[var(--z-sticky-nav)] bg-[var(--color-paper)]/90 backdrop-blur-md border-b border-[var(--color-rule)]">
        <div className="w-full h-16 px-6 sm:px-8 md:px-10 lg:px-12 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--color-ink)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            <span>Steven Asante-Poku Jnr</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs text-[var(--color-muted)] font-normal">
            <a
              href="#projects"
              className="hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
            >
              Projects
            </a>
            <a
              href="#competencies"
              className="hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
            >
              Competencies
            </a>
            <a
              href="#experience"
              className="hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
            >
              Experience
            </a>
            <a
              href="#credentials"
              className="hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
            >
              Credentials
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                setContactModalOpen(true);
              }}
              className="hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200 cursor-pointer"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-line !min-h-[36px] !px-3.5 !text-xs whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="btn-pill !min-h-[36px] !px-4 !text-xs hidden sm:inline-flex whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] cursor-pointer"
            >
              <span>Get in touch</span>
            </button>
          </div>
        </div>
      </header>

      {/* ─── HERO SECTION: FULL-BLEED 3D LIDAR TELEMETRY BACKGROUND ─── */}
      <section className="relative pt-10 pb-16 md:pt-14 md:pb-24 border-b border-[var(--color-rule)] overflow-hidden">
        {/* Full-bleed 3D Lidar Point Cloud Canvas */}
        <FullBleedPointCloud />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headline, Copy & CTAs */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
              className="lg:col-span-8 flex flex-col items-start text-left"
            >
              {/* Dynamic Animated Status & Role Banner */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-[var(--radius-pill)] border border-[var(--color-rule-2)] bg-[var(--color-paper-2)]/90 backdrop-blur-md text-xs text-[var(--color-muted)] mb-6 sm:mb-7 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] motion-safe:animate-pulse" aria-hidden="true" />
                <span className="text-[var(--color-ink)] font-medium">Available for roles:</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentRoleIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="text-[var(--color-accent)] font-medium inline-block"
                  >
                    {rotatingRoles[currentRoleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Restored Original Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-[var(--color-ink)] leading-[1.05] mb-6 sm:mb-8 max-w-[18ch] text-balance">
                Build with intelligence.
              </h1>

              {/* Restored Original Introduction */}
              <p className="lead text-[var(--color-muted)] text-base sm:text-lg mb-10 sm:mb-12 max-w-[50ch] text-pretty leading-relaxed">
                Cloud & AI Solutions Developer blending applied machine learning, hands-on AWS service design, and cybersecurity fundamentals.
              </p>

              {/* Action Buttons: Generous Breathing Room & Distinct Visual Grouping */}
              <div className="pt-4 sm:pt-6 mb-14 md:mb-16 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#projects"
                  className="btn-pill whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
                >
                  <span>Explore featured systems</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="btn-pill-line whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>Send direct message</span>
                </button>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-pill-line whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
                  aria-label="Copy direct email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Stat Indicators with Tabular Numbers */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[var(--color-rule)] w-full max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-light text-[var(--color-ink)] num">
                    93.5<span className="u">%</span>
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-1">Alert triage automated</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-light text-[var(--color-ink)] num">
                    04<span className="u">x</span>
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-1">AWS & Google certs</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-light text-[var(--color-ink)] num">
                    01<span className="u">st</span>
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-1">Bank of Ghana RAG engine</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Floating Profile & Telemetry HUD Card */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="lg:col-span-4 flex flex-col gap-4"
            >
              {/* Profile Card */}
              <div className="ticks p-5 bg-[var(--color-paper-2)]/95 backdrop-blur-md rounded-[var(--radius-card)] shadow-lg border border-[var(--color-rule-2)] flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-[var(--color-muted)] num">
                    Verified Identity
                  </span>
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-[var(--color-paper-3)] border border-[var(--color-rule)] text-[var(--color-accent)] font-medium">
                    Active
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[var(--color-rule-2)] bg-[var(--color-paper-3)] shrink-0">
                    <Image
                      src="/steven.jpg"
                      alt="Steven Asante-Poku Jnr"
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[var(--color-ink)]">Steven Asante-Poku Jnr</div>
                    <div className="text-xs text-[var(--color-muted)]">IT Graduate</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--color-rule)] flex items-center justify-between text-[11px] text-[var(--color-muted)]">
                  <span>Accra, Ghana</span>
                  <span className="text-[var(--color-accent)] font-medium">AWS & Google Certified</span>
                </div>

                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="w-full py-2 px-3 rounded-lg bg-[var(--color-paper-3)] hover:bg-[var(--color-paper)] border border-[var(--color-rule-2)] hover:border-[var(--color-accent)] text-xs text-[var(--color-ink)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>Dispatch Direct Message</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 1: CORE COMPETENCIES ─── */}
      <section id="competencies" className="py-20 md:py-28 lg:py-32 border-b border-[var(--color-rule)]">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--color-ink)]">
                Core engineering disciplines
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-sm leading-relaxed">
              Cross-stack capability spanning generative models, distributed cloud infrastructure, and security posture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {competencies.map((c, idx) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={fadeUp}
                  custom={idx}
                  className="ticks p-7 sm:p-8 md:p-9 bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)] transition-colors duration-200 flex flex-col justify-between rounded-[var(--radius-card)] min-h-[290px] group"
                >
                  <div>
                    <div className="w-11 h-11 rounded-[var(--radius-card)] bg-[var(--color-paper-3)] border border-[var(--color-rule)] flex items-center justify-center text-[var(--color-accent)] group-hover:border-[var(--color-accent)] transition-colors duration-200 mb-6">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-normal text-[var(--color-ink)] mb-3">{c.title}</h3>
                    <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-8">{c.desc}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--color-rule)]">
                    {c.tools.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-1 rounded bg-[var(--color-paper-3)] border border-[var(--color-rule)] text-[var(--color-ink-2)] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: FLAGSHIP PROJECTS ─── */}
      <section id="projects" className="py-20 md:py-28 lg:py-32 border-b border-[var(--color-rule)]">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--color-ink)]">
                Flagship production architectures
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-sm leading-relaxed">
              Production systems solving real regulatory, financial fraud, and ledger reconciliation challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mb-14 md:mb-16">
            {flagshipProjects.map((p, idx) => (
              <motion.article
                key={p.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
                custom={idx}
                className="ticks p-7 sm:p-9 md:p-10 bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)] transition-colors duration-200 flex flex-col justify-between rounded-[var(--radius-card)] group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs text-[var(--color-muted)] num">
                      Index {p.id}
                    </span>
                    {p.metric && (
                      <span className="px-3 py-1 rounded text-[11px] bg-[var(--color-paper-3)] border border-[var(--color-rule-2)] text-[var(--color-accent)] font-medium">
                        {p.metric}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-normal text-[var(--color-ink)] mb-3 leading-snug">
                    {p.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded bg-[var(--color-paper-3)] border border-[var(--color-rule)] text-[var(--color-ink-2)] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Progressive Disclosure: Technical Architecture Highlights */}
                  <AnimatePresence>
                    {expandedInsight === p.id && p.insights && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden mb-6"
                      >
                        <div className="p-4 rounded bg-[var(--color-paper-3)] border border-[var(--color-rule-2)] text-xs space-y-3">
                          <div>
                            <div className="text-xs font-medium text-[var(--color-accent)] mb-1">Architecture</div>
                            <p className="text-[var(--color-ink-2)] leading-relaxed">{p.insights.architecture}</p>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-[var(--color-accent)] mb-1">Security & posture</div>
                            <p className="text-[var(--color-ink-2)] leading-relaxed">{p.insights.security}</p>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-[var(--color-accent)] mb-1">Impact & telemetry</div>
                            <p className="text-[var(--color-ink-2)] leading-relaxed">{p.insights.impact}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="pt-5 mt-2 border-t border-[var(--color-rule)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
                      aria-label={`View ${p.name} repository on GitHub`}
                    >
                      <span>Inspect repository</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    {p.insights && (
                      <button
                        type="button"
                        onClick={() => toggleInsight(p.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors duration-200"
                        aria-expanded={expandedInsight === p.id}
                      >
                        <span>{expandedInsight === p.id ? "Hide technical specs" : "Technical specs"}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${expandedInsight === p.id ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <span className="text-[11px] text-[var(--color-muted)] num">Verified build</span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Project Archive Accordion (Progressive Disclosure) */}
          <div className="ticks p-6 sm:p-8 bg-[var(--color-paper-2)] rounded-[var(--radius-card)]">
            <button
              type="button"
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="w-full flex items-center justify-between text-left py-2 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] active:scale-[0.99] disabled:opacity-50 transition-colors duration-200"
              aria-expanded={showAllProjects}
            >
              <span className="whitespace-nowrap">Project archive ({archiveProjects.length})</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showAllProjects ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {showAllProjects && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 pt-8 border-t border-[var(--color-rule)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {archiveProjects.map((p) => (
                      <div
                        key={p.id}
                        className="p-5 sm:p-6 rounded bg-[var(--color-paper-3)] border border-[var(--color-rule)] flex flex-col justify-between hover:border-[var(--color-rule-2)] transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-3.5">
                            <span className="text-[11px] text-[var(--color-muted)] num">
                              Index {p.id}
                            </span>
                            <a
                              href={p.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--color-muted)] hover:text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors"
                              aria-label={`Open ${p.name} source`}
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                          <h4 className="text-sm font-medium text-[var(--color-ink)] mb-2">{p.name}</h4>
                          <p className="text-xs text-[var(--color-ink-2)] mb-4 leading-relaxed">{p.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-rule)]/50">
                          {p.tags.map((t) => (
                            <span key={t} className="text-[10px] px-2 py-0.5 rounded bg-[var(--color-paper-2)] border border-[var(--color-rule)] text-[var(--color-muted)]">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: EXPERIENCE TIMELINE ─── */}
      <section id="experience" className="py-20 md:py-28 lg:py-32 border-b border-[var(--color-rule)]">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--color-ink)]">
                Experience and research timeline
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-sm leading-relaxed">
              Hands-on contributions in knowledge retrieval, institutional IT operations, and defensive security.
            </p>
          </div>

          <div className="border border-[var(--color-rule)] rounded-[var(--radius-card)] overflow-hidden divide-y divide-[var(--color-rule)]">
            {experienceItems.map((e, idx) => (
              <motion.div
                key={e.index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={idx}
                className="p-7 md:p-10 bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)] transition-colors duration-200 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3">
                  <div className="text-xs text-[var(--color-accent)] font-medium num mb-2">
                    Index {e.index}
                  </div>
                  <div className="text-xs text-[var(--color-muted)] num">{e.period}</div>
                </div>

                <div className="md:col-span-4">
                  <div className="text-sm sm:text-base font-normal text-[var(--color-ink)]">{e.role}</div>
                  <div className="text-xs text-[var(--color-muted)] mt-1.5 leading-relaxed">{e.organization}</div>
                </div>

                <div className="md:col-span-5 text-xs sm:text-sm text-[var(--color-ink-2)] leading-relaxed">
                  {e.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: CREDENTIALS & ACADEMIC FOUNDATION ─── */}
      <section id="credentials" className="py-20 md:py-28 lg:py-32 border-b border-[var(--color-rule)]">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--color-ink)]">
                Certifications and education
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-sm leading-relaxed">
              Verified certifications from Amazon Web Services, Google, Cisco, and The University of Tokyo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {credentials.map((c, idx) => (
              <motion.div
                key={c.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={idx}
                className="ticks p-6 sm:p-8 bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)] transition-colors duration-200 rounded-[var(--radius-card)] flex flex-col justify-between min-h-[170px]"
              >
                <div>
                  <div className="text-[11px] text-[var(--color-accent)] font-medium mb-3">
                    {c.issuer}
                  </div>
                  <h3 className="text-sm sm:text-base font-normal text-[var(--color-ink)] leading-snug">
                    {c.name}
                  </h3>
                </div>
                <div className="pt-4 mt-6 border-t border-[var(--color-rule)] text-[11px] text-[var(--color-muted)] num">
                  Verification status: {c.date}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: CONTACT & DISPATCH ─── */}
      <section id="contact" className="py-20 md:py-28 lg:py-32 border-b border-[var(--color-rule)]">
        <div className="container">
          <div className="ticks p-10 sm:p-16 md:p-20 bg-[var(--color-paper-2)] rounded-[var(--radius-card)] max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[var(--radius-pill)] border border-[var(--color-rule-2)] bg-[var(--color-paper-3)] text-xs text-[var(--color-muted)] mb-7 sm:mb-8 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
              <span>Direct communication channel</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-[var(--color-ink)] mb-6 sm:mb-8 leading-tight text-balance">
              Initiate technical discussions.
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-xl mx-auto mb-10 sm:mb-12 leading-relaxed text-balance">
              Open to full-stack engineering roles, machine learning research projects, and cloud consulting assignments.
            </p>

            <div className="pt-3 sm:pt-6 mb-8 sm:mb-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                className="btn-pill whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Open Contact Modal</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFormOpen(!isFormOpen)}
                aria-expanded={isFormOpen}
                aria-controls="contact-dropdown-form"
                className="btn-pill-line whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] cursor-pointer"
              >
                <span>{isFormOpen ? "Close in-page form" : "Inline message form"}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isFormOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={copyEmail}
                className="btn-pill-line whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Dropping Contact Form with Physics-based Animation */}
            <AnimatePresence>
              {isFormOpen && (
                <motion.div
                  id="contact-dropdown-form"
                  initial={{ opacity: 0, height: 0, y: -24, scale: 0.98 }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                    y: 0,
                    scale: 1,
                    transition: {
                      height: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.35, delay: 0.08 },
                      y: { type: "spring", stiffness: 300, damping: 26 },
                      scale: { duration: 0.35, ease: "easeOut" },
                    },
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    y: -16,
                    scale: 0.98,
                    transition: {
                      height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      opacity: { duration: 0.2 },
                      y: { duration: 0.2 },
                    },
                  }}
                  className="overflow-hidden w-full max-w-xl mx-auto mb-10 text-left"
                >
                  <div className="p-6 sm:p-8 rounded-[var(--radius-card)] bg-[var(--color-paper-3)] border border-[var(--color-rule-2)] relative">
                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--color-rule)]">
                      <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] motion-safe:animate-pulse" aria-hidden="true" />
                        <span className="font-medium text-[var(--color-ink)]">Direct transmission</span>
                        <span className="text-[var(--color-rule-2)]">/</span>
                        <span>Delivers directly to Steven’s inbox</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsFormOpen(false)}
                        className="text-[var(--color-muted)] hover:text-[var(--color-ink)] p-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] cursor-pointer"
                        aria-label="Close contact form"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    {formStatus === "success" ? (
                      <div className="py-8 text-center flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/15 flex items-center justify-center text-[var(--color-accent)] mb-4">
                          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h3 className="text-lg font-medium text-[var(--color-ink)] mb-2">
                          Message dispatched successfully
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-md mx-auto mb-6 leading-relaxed">
                          Your credentials and message have been routed directly to Steven’s email inbox without opening an external email client. Steven will review your note and respond promptly.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setFormStatus("idle");
                            setFormData({ name: "", email: "", organization: "", subject: "", message: "" });
                          }}
                          className="btn-pill-line !text-xs !py-2 !px-4 cursor-pointer"
                        >
                          <span>Send another message</span>
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleFormSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--color-ink)] mb-1.5">
                              Your name <span className="text-[var(--color-accent)]">*</span>
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="e.g. Alex Vance"
                              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--color-ink)] mb-1.5">
                              Your email <span className="text-[var(--color-accent)]">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="e.g. alex@company.com"
                              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="contact-credentials" className="block text-xs font-medium text-[var(--color-ink)] mb-1.5">
                              Credentials or Organization
                            </label>
                            <input
                              id="contact-credentials"
                              type="text"
                              value={formData.organization}
                              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                              placeholder="e.g. Lead Architect at Stripe"
                              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                            />
                          </div>

                          <div>
                            <label htmlFor="contact-subject" className="block text-xs font-medium text-[var(--color-ink)] mb-1.5">
                              Topic or Inquiry type
                            </label>
                            <input
                              id="contact-subject"
                              type="text"
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              placeholder="e.g. Full-Stack Role / ML Collaboration"
                              className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--color-ink)] mb-1.5">
                            Message <span className="text-[var(--color-accent)]">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            required
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Detail your inquiry, project scope, or opportunity…"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] text-xs sm:text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors resize-none"
                          />
                        </div>

                        {formStatus === "error" && (
                          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{errorMessage || "Unable to dispatch message. Please try copying the email."}</span>
                          </div>
                        )}

                        <div className="pt-2 flex items-center justify-between gap-4">
                          <p className="text-[11px] text-[var(--color-muted)]">
                            Routes directly to steventesla756@gmail.com
                          </p>
                          <button
                            type="submit"
                            disabled={formStatus === "submitting"}
                            className="btn-pill !text-xs !py-2.5 !px-5 whitespace-nowrap active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center gap-2"
                          >
                            {formStatus === "submitting" ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                                <span className="whitespace-nowrap">Dispatching…</span>
                              </>
                            ) : (
                              <>
                                <span className="whitespace-nowrap">Transmit message</span>
                                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="inline-flex items-center justify-center divide-x divide-[var(--color-rule)] pt-8 md:pt-10 border-t border-[var(--color-rule)] text-xs text-[var(--color-muted)]">
              <a
                href="https://github.com/Steven256-debug"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 md:px-8 hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors flex items-center gap-1.5"
              >
                <span>GitHub profile</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/steven-asante-poku-jnr"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 md:px-8 hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors flex items-center gap-1.5"
              >
                <span>LinkedIn profile</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 md:px-8 hover:text-[var(--color-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] transition-colors flex items-center gap-1.5"
              >
                <span>Curriculum Vitae</span>
                <Download className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[var(--color-muted)]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            <span>Steven Asante-Poku Jnr</span>
            <span className="text-[var(--color-rule-2)]">/</span>
            <span>Accra, Ghana</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-2 sm:gap-4 text-center sm:text-right text-[var(--color-ink-2)]">
            <span>Designed and developed by Steven Asante-Poku Jnr</span>
            <span className="hidden sm:inline text-[var(--color-rule-2)]">/</span>
            <span className="text-[var(--color-muted)]">© 2026 Solvatech, All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* ─── INTERACTIVE IN-PAGE CONTACT MODAL ─── */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </div>
  );
}
