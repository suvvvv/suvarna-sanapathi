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
  role: "Software Development Engineer | Full Stack & Backend Engineer",
  location: "Bangalore, India",
  /** Short hero intro — recruiter-friendly */
  heroIntro:
    "Full Stack Engineer with experience building scalable backend systems, automation pipelines, and high-performance applications using Java, Spring Boot, React, Kafka, Redis, Kubernetes, and Elasticsearch.",
  /** Longer about paragraph */
  about:
    "Software Development Engineer with expertise in backend and full-stack development using Java, Spring Boot, React.js, and modern cloud infrastructure. Skilled in designing scalable microservices, streamlining data pipelines, and building high-performance systems on Kubernetes, Kafka, and Elasticsearch. Proven record improving system efficiency by 40%+, delivering API latency reductions, and enabling automation across learning platforms.",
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
  Languages: ["Java", "C++", "TypeScript", "JavaScript", "SQL"],
  Frameworks: ["Spring Boot", "Spring MVC", "React.js"],
  Databases: ["MongoDB", "PostgreSQL", "SQL"],
  Tools: ["Docker", "Kubernetes", "Kafka", "Redis", "Git"],
  Cloud: ["AWS", "GCP"],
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
