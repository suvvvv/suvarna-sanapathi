/**
 * Central content & links for Suvarna Sanapathi's portfolio.
 *
 * UPDATE THIS FILE to change copy, URLs, resume path, and section anchors.
 * — Resume file: place your real PDF at `public/` and set `resumeFileName` below.
 * — Social links: full https URLs for LinkedIn & GitHub.
 * — Phone/email: used in Contact and metadata.
 */

/** File under `/public/` served at `/${resumeFileName}` — update if you replace the PDF. */
export const resumeFileName = "SuvarnaSanapathiResume.pdf";

/** Canonical site URL — set `NEXT_PUBLIC_SITE_URL` on Vercel for sitemap, OG, and metadata. */
export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://suvarna-sanapathi.vercel.app";
}

export const site = {
  name: "Suvarna Sanapathi",
  /** Browser tab / SEO title suffix */
  title: "Suvarna Sanapathi — Software Engineer",
  /** One-line role for hero + metadata */
  role: "Software Engineer | Backend & Full-Stack | Solana / Web3 Builder",
  location: "Bangalore, India",
  /** Short hero intro — recruiter-friendly */
  heroIntro:
    "Software engineer shipping production backend systems for 50K+ users (Java, Spring Boot, Kafka, Kubernetes) and solo Web3 builds on Solana (Rust, Anchor, Umbra SDK).",
  /** Longer about paragraph */
  about:
    "Software engineer with production backend depth and a solo Web3 builder track record. By day: Java/Spring Boot/Kafka/Kubernetes services running for 50K+ learners at Vedantu — 40% API latency improvement, 60% faster document delivery, 80% reduction in manual ops. After hours: solo Solana builds with Rust, Anchor, and the Umbra SDK, plus hackathon submissions across Solana privacy, Civic Auth identity, and AI co-pilots for crypto investors. I cross from latency-dashboard production engineering into shipping verifiable on-chain products end-to-end.",
  /** Contact — UPDATE phone/email if they change */
  phone: "+91 8125687719",
  phoneTel: "+918125687719",
  email: "suvarnasanapathi2001@gmail.com",
  /** Full URLs — UPDATE if handles change */
  linkedInUrl: "https://www.linkedin.com/in/suvarna-sanapathi-a08097190",
  githubUrl: "https://github.com/suvvvv",
} as const;

/** Section IDs — must match `href` in Navbar and `id` on sections */
export const sectionIds = {
  hero: "hero",
  about: "about",
  whatIBuild: "what-i-build",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  impact: "impact",
  contact: "contact",
} as const;

export const navLinks = [
  { href: `#${sectionIds.about}`, label: "About" },
  { href: `#${sectionIds.whatIBuild}`, label: "What I Build" },
  { href: `#${sectionIds.skills}`, label: "Skills" },
  { href: `#${sectionIds.experience}`, label: "Experience" },
  { href: `#${sectionIds.projects}`, label: "Projects" },
  { href: `#${sectionIds.impact}`, label: "Impact" },
  { href: `#${sectionIds.contact}`, label: "Contact" },
] as const;

export const skills = {
  Languages: ["Java", "Rust", "TypeScript", "JavaScript", "C++", "SQL"],
  Frameworks: ["Spring Boot", "Spring MVC", "Anchor", "React.js", "Next.js"],
  Databases: ["MongoDB", "PostgreSQL", "SQL"],
  Tools: ["Docker", "Kubernetes", "Kafka", "Redis", "Git"],
  Cloud: ["AWS", "GCP"],
  Web3: [
    "Solana",
    "Umbra SDK",
    "Civic Auth",
    "Solana web3.js",
    "Smart Contracts / Programs",
    "PDA · CPI",
    "Telegram Bot API",
  ],
  Other: [
    "Elasticsearch",
    "System Design",
    "OOP",
    "TDD",
    "Algorithms",
    "Data Structures",
  ],
} as const;

export const experience = [
  {
    company: "Vedantu",
    role: "Software Engineer (Full-Stack / Backend)",
    duration: "Nov 2022 – Present",
    location: "Bengaluru, India",
    bullets: [
      "Designed and scaled backend services in Java (Spring Boot, MVC) handling multi-threaded data flows for 50k+ learners.",
      "Deployed a PDF-to-Image microservice on Kubernetes with Docker, GCS, and CDN; improved document delivery speed by 60%.",
      "Automated student session scheduling via Kafka + Google Calendar API; cut manual errors by 30% and saved 10+ hours/week.",
      "Accelerated APIs by 40% through MongoDB query optimization, advanced indexing, and Redis-based caching strategies.",
    ],
  },
] as const;

export type Project = {
  id: string;
  title: string;
  description: string;
  impact: readonly string[];
  tech: readonly string[];
};

export const projects: readonly Project[] = [
  {
    id: "penumbra",
    title: "Penumbra — Private Vesting on Solana",
    description:
      "Solo Anchor program + Next.js dApp that makes Solana token unlocks unobservable. Built on the Umbra SDK for the Umbra Hackathon track.",
    impact: [
      "Anchor program deployed live to Solana devnet",
      "8 Umbra SDK factory integrations end-to-end",
      "Foundation, investor & CPA dashboards + interactive simulator",
    ],
    tech: ["Rust", "Anchor", "Solana", "Umbra SDK", "Next.js", "TypeScript"],
  },
  {
    id: "solana-trading-bot",
    title: "Solana Trading Bot",
    description:
      "End-to-end automated trading bot covering ingestion, signal generation, execution alerts, and historical validation.",
    impact: [
      "Multi-source aggregation: live news feeds + on-chain whale activity",
      "Hybrid rule-based + ML/AI signal engine with real-time Telegram alerts",
      "Backtester replays strategies against 2 years of historical data",
    ],
    tech: ["Solana", "Telegram Bot API", "ML / AI", "TypeScript", "Backtesting"],
  },
  {
    id: "civic-momentum",
    title: "Civic Momentum",
    description:
      "Identity-based Web3 app on Civic Auth — embedded wallets, soulbound NFT identity, XP, badges, and unlockable features.",
    impact: [
      "Seamless login via Civic Auth + embedded wallet",
      "Soulbound NFT identity layer",
      "Identity-gated XP and badge progression",
    ],
    tech: ["Civic Auth", "Solana", "Embedded Wallets", "SBT", "Next.js"],
  },
  {
    id: "openclaw",
    title: "OpenClaw — AI Co-Pilot for Crypto Investors",
    description:
      "Spark Hackathon submission. Wallet tracking, AI-generated portfolio summaries, and strategy suggestions for crypto traders.",
    impact: [
      "Live wallet activity tracking",
      "AI-generated portfolio summaries",
      "Strategy suggestion engine for active traders",
    ],
    tech: ["AI / LLM", "Web3", "Wallet APIs", "Next.js"],
  },
  {
    id: "pdf-image",
    title: "PDF-to-Image Conversion Service",
    description:
      "Architected a Kubernetes-based microservice delivering optimized images for educational content.",
    impact: [
      "Reduced load times by 45%",
      "Improved document delivery speed by 60%",
      "Reduced support tickets by 15%",
    ],
    tech: ["Java", "Docker", "Kubernetes", "GCS", "CDN"],
  },
  {
    id: "scheduling",
    title: "Attendance & Scheduling Automation",
    description:
      "Built Kafka + Google Calendar-based automation for student session scheduling.",
    impact: [
      "Reduced manual scheduling by 80%",
      "Saved 10+ hours/week",
      "Scaled for hundreds of concurrent classes",
    ],
    tech: ["Java", "Kafka", "Redis", "Google Calendar API", "MongoDB"],
  },
  {
    id: "search",
    title: "Elasticsearch Search System",
    description:
      "Designed and tuned Elasticsearch pipelines for fast and relevant content discovery.",
    impact: [
      "Improved search latency by 35%",
      "Boosted student engagement by 20%",
      "Supported millions of indexed records",
    ],
    tech: ["Elasticsearch", "Java", "MongoDB", "Redis"],
  },
] as const;

export const metrics = [
  { label: "Learners impacted", value: "50k+", detail: "At scale in production" },
  { label: "API performance", value: "40%+", detail: "Measured improvement" },
  { label: "Faster document delivery", value: "60%", detail: "End-to-end latency" },
  { label: "Manual scheduling reduced", value: "80%", detail: "Operational efficiency" },
] as const;

export const whatIBuild = [
  {
    title: "Scalable Backend Systems",
    description:
      "Microservices, caching, and data stores tuned for throughput and reliability—built for real traffic, not demos.",
    icon: "server" as const,
  },
  {
    title: "Automation Pipelines",
    description:
      "Event-driven workflows that remove toil: scheduling, integrations, and operational guardrails recruiters can trace to outcomes.",
    icon: "workflow" as const,
  },
  {
    title: "Search & Performance Optimization",
    description:
      "Elasticsearch-backed discovery, query tuning, and latency work—measurable wins on latency and engagement.",
    icon: "gauge" as const,
  },
] as const;
