/**
 * Everything the page says, in one place. Every number here comes from the
 * verified resume (olympus-workflow/resume/resume-naukri.html), the taskvet
 * README, or GitHub itself. Check a fact before changing it.
 */

/** Canonical site URL: set NEXT_PUBLIC_SITE_URL on Vercel for the sitemap and metadata. */
export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://suvarna-sanapathi-portifolio.vercel.app";
}

export const profile = {
  name: "Suvarna Sanapathi",
  firstName: "Suvarna",
  lastName: "Sanapathi",
  title: "Suvarna Sanapathi | Software engineer, AI evaluations",
  description:
    "Software engineer in Bengaluru working on AI evaluations, RL environments and agent infrastructure. Author of taskvet, an open-source tool that finds coding-agent tasks where a wrong solution still gets full marks.",
  email: "suvarnasanapathi2001@gmail.com",
  github: "https://github.com/suvvvv",
  linkedin: "https://www.linkedin.com/in/suvarna-sanapathi-a08097190",
  taskvet: "https://github.com/suvvvv/taskvet",
  resume: "/Suvarna_Sanapathi_Resume.pdf",
} as const;

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#findings", label: "Findings" },
  { href: "#open-source", label: "Open source" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
] as const;

const gh = (path: string) => `https://github.com/${path}`;
const mergedBy = (repo: string) => gh(`${repo}/pulls?q=is%3Apr+author%3Asuvvvv+is%3Amerged`);

/* ---------- hero stack ---------- */

export type Block = { title: string; line: string; tag?: string; href: string };
export type StackColumn = { title: string; sub: string; blocks: readonly Block[]; dashed?: boolean };

export const stack: readonly StackColumn[] = [
  {
    title: "Benchmarks",
    sub: "findings in 13",
    blocks: [
      { title: "Terminal-Bench", line: "18 of 79 full marks behave wrongly", tag: "Fixed", href: "#f-terminal-bench" },
      { title: "FrontierSWE v2", line: "99/99 for a wrong simulator", tag: "Reported", href: "#f-frontier-swe" },
      { title: "Aider polyglot", line: "7 of 34 tasks pass a wrong answer", tag: "Study", href: "#f-aider" },
      { title: "Repo2RLEnv", line: "15 of 100 tasks fail their own fix", tag: "Reported", href: "#f-repo2rlenv" },
      { title: "swe-task-bench", line: "4 wrong “solved” scores", tag: "Fixed", href: "#f-swe-task-bench" },
    ],
  },
  {
    title: "Java & Kotlin",
    sub: "26 merged PRs",
    blocks: [
      { title: "Hibernate ORM", line: "11 merged", tag: "Java", href: "#oss-hibernate-orm" },
      { title: "Embabel", line: "4 merged", tag: "Kotlin", href: "#oss-embabel-agent" },
      { title: "LangGraph4j", line: "3 merged", tag: "Java", href: "#oss-langgraph4j" },
      { title: "A2A, JBang, SmallRye, Weaviate", line: "8 merged", tag: "Java", href: "#oss-a2a-java" },
    ],
  },
  {
    title: "TypeScript & Go",
    sub: "34 merged PRs",
    blocks: [
      { title: "OneUptime", line: "23 merged", tag: "TypeScript", href: "#oss-oneuptime" },
      { title: "react-admin", line: "4 merged", tag: "TypeScript", href: "#oss-react-admin" },
      { title: "React Spectrum, LogicMonitor MCP", line: "3 merged", tag: "TypeScript", href: "#oss-react-spectrum" },
      { title: "NATS, Supabase Auth, prospect", line: "4 merged", tag: "Go", href: "#oss-nats-server" },
    ],
  },
  {
    title: "In review",
    sub: "open PRs",
    dashed: true,
    blocks: [
      { title: "Embabel", line: "a plan check before it runs", tag: "#2357", href: gh("embabel/embabel-agent/pull/2357") },
      { title: "x402", line: "FastAPI middleware", tag: "#4866", href: gh("x402-foundation/x402/pull/4866") },
      { title: "Bifrost", line: "OpenAI streaming", tag: "#11431", href: gh("maximhq/bifrost/pull/11431") },
      { title: "ClickHouse Java", line: "JDBC Wrapper contract", tag: "#3747", href: gh("ClickHouse/clickhouse-java/pull/3747") },
    ],
  },
];

/* ---------- findings ---------- */

export type FindingStatus = "Fixed" | "Reported" | "Study";
export type Link = { label: string; href: string };
export type Finding = {
  id: string;
  bench: string;
  status: FindingStatus;
  title: string;
  note?: string;
  links: readonly Link[];
};

export const findings: readonly Finding[] = [
  {
    id: "swe-task-bench",
    bench: "swe-task-bench",
    status: "Fixed",
    title: "Planted bugs survived in 5 of 16 tasks, and 4 saved AI attempts flipped from “resolved” to failed",
    note: "In one task, two saved attempts crashed on a prompt with no input and still counted as solved, because the test only checked the exit code. The maintainer added tests, regraded, credits taskvet, and now runs it on every pull request that changes a task.",
    links: [
      { label: "Write-up", href: gh("Rashed-AlAmin/swe-task-bench#test-strength-audit-taskvet") },
      { label: "CI workflow", href: gh("Rashed-AlAmin/swe-task-bench/blob/main/.github/workflows/taskvet.yml") },
    ],
  },
  {
    id: "checkhound",
    bench: "checkhound",
    status: "Fixed",
    title: "Unsafe fixes still scored “safe”, for example an API-key check that accepts an empty header",
    note: "A prompt-injection benchmark in Harbor’s datasets. Fixed the same day.",
    links: [{ label: "Report", href: gh("harbor-framework/harbor-datasets/pull/352#issuecomment-7587269863") }],
  },
  {
    id: "terminal-bench",
    bench: "Terminal-Bench",
    status: "Fixed",
    title: "18 of 79 full-mark leaderboard attempts behave differently from the program they had to copy",
    note: "Checked against real leaderboard attempts. Terminal-Bench fixed the task’s verifier and credits the report: 44 of the 79 attempts pass the fixed one. In another task, the reference solution itself can lose events that arrive late; that issue is still open.",
    links: [
      { label: "Report", href: gh("harbor-framework/terminal-bench/pull/1612#issuecomment-7484656026") },
      { label: "Fix #3099", href: gh("harbor-framework/terminal-bench/pull/3099") },
      { label: "Issue #2954", href: gh("harbor-framework/terminal-bench/issues/2954") },
    ],
  },
  {
    id: "aider",
    bench: "Aider polyglot",
    status: "Study",
    title: "In at least 7 of 34 Python tasks, a wrong solution passes every test",
    note: "The tests missed 78 of 1,165 planted bugs. In one task, a solution that ranks three of a kind level with a straight still gets full marks.",
    links: [{ label: "Study", href: gh("suvvvv/taskvet/blob/main/studies/polyglot-python.md") }],
  },
  {
    id: "frontier-swe",
    bench: "FrontierSWE v2",
    status: "Reported",
    title: "The circuit-simulator grader gave 99/99 to a simulator that ignored 25 model parameters",
    note: "I traced it to how the grader compares sweep results and proposed a fix: the wrong simulator drops to 90, and correct ones keep their scores.",
    links: [
      { label: "Issue #24", href: gh("Proximal-Labs/frontier-swe-v2/issues/24") },
      { label: "Fix #25", href: gh("Proximal-Labs/frontier-swe-v2/pull/25") },
    ],
  },
  {
    id: "skillsbench",
    bench: "SkillsBench",
    status: "Reported",
    title: "3 of 15 tasks give full reward to wrong answers",
    links: [{ label: "Issue #1120", href: gh("benchflow-ai/skillsbench/issues/1120") }],
  },
  {
    id: "repo2rlenv",
    bench: "Hugging Face Repo2RLEnv",
    status: "Reported",
    title: "15 of 100 tasks in the RL dataset no longer give their own correct solution full reward",
    note: "I ran all 100 tasks. A related fix of mine, which restores 16 broken task instructions, was merged.",
    links: [
      { label: "Issue #322", href: gh("huggingface/Repo2RLEnv/issues/322") },
      { label: "Merged fix #355", href: gh("huggingface/Repo2RLEnv/pull/355") },
    ],
  },
  {
    id: "featbench",
    bench: "FeatBench",
    status: "Reported",
    title: "7 of 156 tasks run no existing tests, so breaking old behaviour still passes, and 5 more accept unfinished solutions",
    links: [{ label: "Issue #11", href: gh("THU-Agent/FeatBench/issues/11") }],
  },
  {
    id: "swe-smith",
    bench: "Harbor SWE-smith",
    status: "Reported",
    title: "10 of 100 reference patches are corrupt, so those tasks can’t be solved as shipped",
    links: [{ label: "Report", href: gh("harbor-framework/harbor-datasets/issues/282#issuecomment-7733805665") }],
  },
  {
    id: "prospect",
    bench: "prospect (Echo suite)",
    status: "Reported",
    title: "A task that a correct fix couldn’t pass, among problems the maintainer hadn’t seen",
    note: "The maintainer filed 10 issues from the report.",
    links: [{ label: "prospect", href: gh("ARMeeru/prospect") }],
  },
];

export const quotes = [
  {
    text: "taskvet’s report on our Echo suite found problems we hadn’t seen, including a task that a correct fix couldn’t pass, and we filed 10 issues from it.",
    who: "Meeru",
    where: "prospect",
    href: gh("ARMeeru/prospect"),
  },
  {
    text: "On a public Harbor task, taskvet found a test gap I independently confirmed by calling the function directly; verifier-audit missed it but flagged something else: the grader imports submitted code.",
    who: "Sohaib",
    where: "verifier-audit",
    href: gh("pseudog0d/verifier-audit"),
  },
] as const;

/* ---------- open source ---------- */

export type Contribution = { id: string; name: string; repo: string; count: number; lang: string; note?: string };

/** Merged pull requests in repositories owned by other people (GitHub search, 1 Jan 2027). */
export const merged: readonly Contribution[] = [
  { id: "oneuptime", name: "OneUptime", repo: "OneUptime/oneuptime", count: 23, lang: "TypeScript", note: "with about 3,800 lines of unit tests" },
  { id: "hibernate-orm", name: "Hibernate ORM", repo: "hibernate/hibernate-orm", count: 11, lang: "Java" },
  { id: "react-admin", name: "react-admin", repo: "marmelab/react-admin", count: 4, lang: "TypeScript" },
  { id: "embabel-agent", name: "Embabel", repo: "embabel/embabel-agent", count: 4, lang: "Kotlin" },
  { id: "langgraph4j", name: "LangGraph4j", repo: "langgraph4j/langgraph4j", count: 3, lang: "Java" },
  { id: "react-spectrum", name: "React Spectrum", repo: "adobe/react-spectrum", count: 2, lang: "TypeScript" },
  { id: "a2a-java", name: "A2A Java SDK", repo: "a2aproject/a2a-java", count: 2, lang: "Java" },
  { id: "jbang", name: "JBang", repo: "jbangdev/jbang", count: 2, lang: "Java" },
  { id: "smallrye", name: "SmallRye Reactive Messaging", repo: "smallrye/smallrye-reactive-messaging", count: 2, lang: "Java" },
  { id: "weaviate", name: "Weaviate Java client", repo: "weaviate/java-client", count: 2, lang: "Java" },
  { id: "malli", name: "malli", repo: "metosin/malli", count: 2, lang: "Clojure" },
  { id: "prospect", name: "prospect", repo: "ARMeeru/prospect", count: 2, lang: "Go" },
  { id: "supabase-auth", name: "Supabase Auth", repo: "supabase/auth", count: 1, lang: "Go", note: "a LinkedIn sign-in crash" },
  { id: "nats-server", name: "NATS Server", repo: "nats-io/nats-server", count: 1, lang: "Go" },
  { id: "logicmonitor-mcp", name: "LogicMonitor MCP server", repo: "logicmonitor/logicmonitor-api-mcp", count: 1, lang: "TypeScript" },
  { id: "reitit", name: "reitit", repo: "metosin/reitit", count: 1, lang: "Clojure" },
  { id: "repo2rlenv", name: "Hugging Face Repo2RLEnv", repo: "huggingface/Repo2RLEnv", count: 1, lang: "Python" },
  { id: "swe-task-bench", name: "swe-task-bench", repo: "Rashed-AlAmin/swe-task-bench", count: 1, lang: "Python" },
];

export const mergedTotal = merged.reduce((n, c) => n + c.count, 0);
export const mergedHref = (repo: string) => mergedBy(repo);
export const allMergedHref = "https://github.com/search?q=author%3Asuvvvv+is%3Apr+is%3Amerged+-user%3Asuvvvv&type=pullrequests";

export const inReview: readonly { name: string; href: string; what: string }[] = [
  { name: "Embabel #2357", href: gh("embabel/embabel-agent/pull/2357"), what: "Let a PlanChecker veto a plan before it runs" },
  { name: "Embabel #2423", href: gh("embabel/embabel-agent/pull/2423"), what: "Keep Gemini’s thought parts out of streamed answers" },
  { name: "x402 #4866", href: gh("x402-foundation/x402/pull/4866"), what: "Handle ASGI scopes without raw_path in the FastAPI middleware" },
  { name: "Bifrost #11431", href: gh("maximhq/bifrost/pull/11431"), what: "End the OpenAI stream on a chunk that doesn’t decode" },
  { name: "ClickHouse Java #3747", href: gh("ClickHouse/clickhouse-java/pull/3747"), what: "Follow the JDBC Wrapper contract in array result sets" },
  { name: "SigNoz collector #1030", href: gh("SigNoz/signoz-otel-collector/pull/1030"), what: "Add the instance id in the resource format the config uses" },
];

/* ---------- toolkit ---------- */

export const toolkit: readonly { group: string; items: readonly string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "Go", "TypeScript", "JavaScript", "React", "Kotlin", "SQL"] },
  { group: "Backend", items: ["Spring Boot", "Node.js", "Express", "REST APIs", "Microservices", "Kafka", "Redis queues", "Event-driven systems", "Retries and idempotency"] },
  { group: "AI and LLM", items: ["AI agents", "RAG", "Knowledge graphs", "MCP servers", "LLM applications", "Eval suites and CI gates"] },
  { group: "Cloud and DevOps", items: ["GCP", "AWS", "Docker", "Kubernetes", "ArgoCD", "GitLab CI", "GitHub Actions", "Linux", "Datadog", "Grafana", "CloudWatch"] },
  { group: "Data and search", items: ["MongoDB", "PostgreSQL", "Elasticsearch", "BigQuery", "Redis"] },
  { group: "Mobile and frontend", items: ["React Native", "React", "Next.js"] },
];

export const writing: readonly { title: string; sub: string; href: string }[] = [
  {
    title: "What passes that shouldn’t: grading gaps in AI coding benchmarks",
    sub: "taskvet study · December 2026",
    href: gh("suvvvv/taskvet/blob/main/studies/what-passes-2026-12.md"),
  },
  {
    title: "Can a wrong solution get full marks? Vetting 34 coding-benchmark tasks",
    sub: "taskvet study · Aider polyglot, Python",
    href: gh("suvvvv/taskvet/blob/main/studies/polyglot-python.md"),
  },
];
