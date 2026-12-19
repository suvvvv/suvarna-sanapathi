/**
 * Central content & links for Suvarna Sanapathi's portfolio.
 *
 * UPDATE THIS FILE to change copy, URLs, resume path, and section anchors.
 * — Resume file: place your real PDF at `public/` and set `resumeFileName` below.
 * — Social links: full https URLs for LinkedIn & GitHub.
 * — Phone/email: used in Contact and metadata.
 */

/** File under `/public/` served at `/${resumeFileName}` — update if you replace the PDF. */
export const resumeFileName = "Suvarna_Sanapathi_Resume.pdf";

/** Canonical site URL — set `NEXT_PUBLIC_SITE_URL` on Vercel for sitemap, OG, and metadata. */
export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://suvarna-sanapathi-portifolio.vercel.app";
}

export const site = {
  name: "Suvarna Sanapathi",
  /** Browser tab / SEO title suffix */
  title: "Suvarna Sanapathi — Software Engineer",
  /** One-line role for hero + metadata */
  role: "Software engineer working on AI agents and evals",
  location: "Bengaluru, India",
  /** Short hero intro */
  heroIntro:
    "I build AI agent systems, and the checks that show whether they work. I made taskvet, an open-source tool that finds coding-agent tasks where a wrong solution still gets full marks.",
  /** Longer about paragraph */
  about:
    "AI agents are scored by tests, so a weak test means a wrong score. I look for those weak tests: with taskvet, and by reviewing public benchmarks and reporting what I find, with evidence. At Vedantu, where I've worked since 2022, I build AI agent systems and production backend services. I also contribute fixes to open-source projects such as Hibernate, Supabase and NATS.",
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
  contact: "contact",
} as const;

export const navLinks = [
  { href: `#${sectionIds.about}`, label: "About" },
  { href: `#${sectionIds.projects}`, label: "Work" },
  { href: `#${sectionIds.experience}`, label: "Experience" },
  { href: `#${sectionIds.whatIBuild}`, label: "What I Build" },
  { href: `#${sectionIds.skills}`, label: "Skills" },
  { href: `#${sectionIds.contact}`, label: "Contact" },
] as const;

export const heroSignals = [
  { label: "Bugs planted", value: "1,165" },
  { label: "Tasks studied", value: "34" },
  { label: "Merged PRs", value: "60" },
  { label: "Current", value: "Vedantu" },
] as const;

export const skills = {
  "Evals and testing": ["Agent evals", "Hidden test suites", "Mutation testing", "Fuzz testing", "MCP servers"],
  Languages: ["Python", "Java", "Go", "Rust", "TypeScript", "Clojure", "SQL"],
  Frameworks: ["FastAPI", "Spring Boot", "React", "React Native", "Next.js"],
  Data: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "BigQuery"],
  Infrastructure: ["Docker", "Kubernetes", "Kafka", "Linux", "CI/CD", "AWS", "GCP"],
} as const;

export const experience = [
  {
    company: "Vedantu",
    role: "Software Engineer 2",
    duration: "May 2025 – Present",
    location: "Bengaluru, India",
    bullets: [
      "Proposed and built Cortex, an AI agent for incident triage used by on-call engineers, cutting triage from 45 to 7 minutes. Every change must pass an eval suite of past incidents before it ships, and any production action waits for an engineer's approval.",
      "Proposed and built Anton, a Python/FastAPI developer-automation platform that saves about 40 engineer-hours a week across 40+ microservices: a Redis-backed event queue, duplicate-event handling, retries with backoff, and custom MCP servers.",
      "Built VTeacher, a React Native/TypeScript app for teachers, as its only developer.",
    ],
  },
  {
    company: "Vedantu",
    role: "Software Engineer 1",
    duration: "Apr 2024 – Apr 2025",
    location: "Bengaluru, India",
    bullets: [
      "Moved 9 services to GCP, including configuration, CI/CD and monitoring.",
      "Cut API latency by 40% by reworking MongoDB queries and indexes.",
    ],
  },
  {
    company: "Vedantu",
    role: "Associate Software Engineer (joined as an intern, Nov 2022)",
    duration: "Aug 2023 – Mar 2024",
    location: "Bengaluru, India",
    bullets: [
      "Built a Google Calendar integration with Java, Spring Boot and Kafka that cut manual scheduling by 80%, with a job that finds and repairs mismatches.",
      "Cut Elasticsearch search latency by 35% and built a Kubernetes PDF-to-image service that made delivery 60% faster.",
    ],
  },
] as const;

export type Project = {
  id: string;
  title: string;
  /** Small label in the card's corner */
  kind: string;
  description: string;
  impact: readonly string[];
  tech: readonly string[];
  links: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    id: "taskvet",
    title: "taskvet",
    kind: "Open source",
    description:
      "Finds coding-agent tasks where a wrong solution still gets full marks. It plants small bugs in the reference solution, or leaves out parts of it, and checks whether the tests notice. For each gap it proves, it writes the missing test. It also finds flaky and leaked tests, and uses no AI model.",
    impact: [
      "Findings in 13 public benchmarks, several fixed by their maintainers",
      "swe-task-bench fixed 4 wrong \"solved\" scores, and now runs taskvet in CI on every pull request that changes a task",
      "In 34 Aider polyglot tasks, the tests missed 78 of 1,165 planted bugs, and in at least 7 a wrong solution passes every test",
      "\"taskvet's report on our Echo suite found problems we hadn't seen, including a task that a correct fix couldn't pass, and we filed 10 issues from it.\" — Meeru, prospect",
    ],
    tech: ["Python", "Docker", "GitHub Actions", "Mutation testing"],
    links: [
      { label: "GitHub", href: "https://github.com/suvvvv/taskvet" },
      { label: "Study", href: "https://github.com/suvvvv/taskvet/blob/main/studies/polyglot-python.md" },
    ],
  },
  {
    id: "frontier-swe",
    title: "FrontierSWE v2 grader gap",
    kind: "Benchmark review",
    description:
      "The grader of its circuit-simulator task gave 99/99 to a simulator that ignores 25 model parameters, the same score as the real one.",
    impact: [
      "Traced it to how the grader compares sweep results",
      "Proposed a fix: the wrong simulator drops to 90, and correct ones keep their scores",
      "Both are open and waiting for review",
    ],
    tech: ["Python", "ngspice", "Docker"],
    links: [
      { label: "Issue #24", href: "https://github.com/Proximal-Labs/frontier-swe-v2/issues/24" },
      { label: "Fix #25", href: "https://github.com/Proximal-Labs/frontier-swe-v2/pull/25" },
    ],
  },
  {
    id: "terminal-bench",
    title: "Terminal-Bench reviews",
    kind: "Benchmark review",
    description:
      "Two reviews of Terminal-Bench tasks, each checked against real leaderboard attempts.",
    impact: [
      "18 of 79 full-mark attempts at one task behave differently from the program they had to copy",
      "Reported a bug in another task's reference solution, which can lose events that arrive late",
    ],
    tech: ["Python", "Docker"],
    links: [
      { label: "Report", href: "https://github.com/harbor-framework/terminal-bench/pull/1612#issuecomment-7484656026" },
      { label: "Issue #2954", href: "https://github.com/harbor-framework/terminal-bench/issues/2954" },
    ],
  },
  {
    id: "triage",
    title: "Cortex and Anton",
    kind: "At Vedantu",
    description:
      "Cortex is an AI agent that helps on-call engineers triage production incidents. Anton is a Python/FastAPI developer-automation platform with custom MCP servers.",
    impact: [
      "Cortex cut on-call triage from 45 to 7 minutes",
      "Every Cortex change must pass an eval suite of past incidents, and any production action waits for an engineer's approval",
      "Anton saves about 40 engineer-hours a week across 40+ microservices, on a Redis-backed event queue",
    ],
    tech: ["AI agents", "Evals", "Python", "FastAPI", "Redis", "MCP"],
    links: [],
  },
  {
    id: "open-source",
    title: "Open-source fixes",
    kind: "Open source",
    description: "60 merged pull requests in projects maintained by other people.",
    impact: [
      "OneUptime (23), Hibernate ORM (11), react-admin (4), React Spectrum (2)",
      "Agent frameworks: LangGraph4j (3), Embabel (2) and the Java SDK for the A2A agent protocol (2)",
      "A fix for a LinkedIn sign-in crash in Supabase Auth, and a fix in NATS server",
    ],
    tech: ["Java", "TypeScript", "Go", "Clojure"],
    links: [
      { label: "All merged PRs", href: "https://github.com/search?q=author%3Asuvvvv+is%3Apr+is%3Amerged&type=pullrequests" },
    ],
  },
  {
    id: "recourse",
    title: "Recourse",
    kind: "Hackathon",
    description:
      "Helps people decide whether a complaint against a bank is worth filing, using nearly 500,000 public US complaints.",
    impact: ["Top 100 in a Google Cloud hackathon", "A four-step agent pipeline on top of BigQuery"],
    tech: ["Google ADK", "Gemini", "BigQuery"],
    links: [{ label: "GitHub", href: "https://github.com/suvvvv/recourse" }],
  },
];

export const whatIBuild = [
  {
    title: "Evals you can trust",
    description:
      "Checks that catch weak tests, flaky tests and graders that accept wrong answers, before they give an agent the wrong score.",
    icon: "gauge" as const,
  },
  {
    title: "AI agents for real work",
    description:
      "Agents that take over slow, repeated engineering work, with an eval suite behind every change and a person approving risky actions.",
    icon: "workflow" as const,
  },
  {
    title: "Backend systems",
    description:
      "Production services in Java and Python, with the caching, queues, retries and monitoring that keep them running.",
    icon: "server" as const,
  },
] as const;
