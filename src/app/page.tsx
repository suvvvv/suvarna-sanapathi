import type { ReactNode } from "react";
import { Findings } from "@/components/Findings";
import {
  allMergedHref,
  findings,
  inReview,
  merged,
  mergedHref,
  mergedTotal,
  nav,
  profile,
  quotes,
  stack,
  toolkit,
  writing,
} from "@/lib/content";

/** A link that leaves the site. */
function Ext({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

const gh = (path: string) => `https://github.com/${path}`;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <nav aria-label="Sections">
        <div className="in">
          <b>{profile.name}</b>
          <div className="scroll">
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href={profile.resume}>Resume</a>
          </div>
        </div>
      </nav>

      <header className="band hero">
        <div className="who">
          <h1>
            {profile.firstName}
            <br />
            {profile.lastName}
          </h1>
          <div className="role">Software engineer at Vedantu in Bengaluru. Author of taskvet.</div>
          <p>
            I want to work on <strong>AI evaluations</strong>, <strong>RL environments</strong> and{" "}
            <strong>agent infrastructure</strong>. I built{" "}
            <Ext className="k" href={profile.taskvet}>
              taskvet
            </Ext>
            , an open-source tool that finds coding-agent tasks where a wrong solution still gets full marks, with
            findings in{" "}
            <a className="k" href="#findings">
              13 public benchmarks
            </a>
            . At Vedantu I’m the only developer of <b className="k">VTeacher</b>, the app used by all teachers across
            Vedantu, and on the core team of <b className="k">Anton</b>, our AI engineering assistant. I’ve had{" "}
            <a className="k" href="#open-source">
              {mergedTotal} pull requests merged
            </a>{" "}
            in projects such as Hibernate ORM, Supabase Auth and NATS.
          </p>
          <p>B.Tech in Computer Science, RGUKT Nuzvid (2023, CGPA 9.2). I joined Vedantu as an intern in November 2022.</p>
          <div className="links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <Ext href={profile.github}>GitHub</Ext>
            <Ext href={profile.linkedin}>LinkedIn</Ext>
            <Ext href={profile.taskvet}>taskvet</Ext>
            <a href={profile.resume}>Resume (PDF)</a>
          </div>
        </div>

        <div className="stack" aria-label="Benchmark findings and open-source work">
          {stack.map((col) => (
            <div key={col.title} className={col.dashed ? "col rev" : "col"}>
              <h4>
                {col.title}
                <small>{col.sub}</small>
              </h4>
              {col.blocks.map((b) => {
                const external = b.href.startsWith("http");
                return (
                  <a
                    key={b.title}
                    className="blk"
                    href={b.href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    <b>{b.title}</b>
                    <span>{b.line}</span>
                    {b.tag ? <i>{b.tag}</i> : null}
                  </a>
                );
              })}
              <div className="base" />
            </div>
          ))}
        </div>
      </header>

      <main id="main">
        <section className="band" id="work">
          <div className="in">
            <div className="head">
              <h2>Work</h2>
              <p>What I want to do next, and the work I’d build it on.</p>
            </div>
            <div className="areas">
              <div>
                <h3>AI evaluations</h3>
                <p>
                  Checking whether a test can tell a right answer from a wrong one. <b className="k">taskvet</b> plants
                  small bugs in a task’s reference solution and leaves out parts of it, then shows which ones the hidden
                  tests never catch, with an input that proves the answer is wrong. It uses no AI model, so the same task
                  gives the same report every time. Findings in <a href="#findings">13 public benchmarks</a>, several
                  fixed by their maintainers.
                </p>
              </div>
              <div>
                <h3>RL environments</h3>
                <p>
                  A coding task is an RL environment, and a grader that passes a wrong fix rewards the wrong thing. I ran
                  all 100 tasks of Hugging Face’s Repo2RLEnv and found 15 that no longer give their own solution full
                  reward (<Ext href={gh("huggingface/Repo2RLEnv/issues/322")}>#322</Ext>), and a related fix of mine was
                  merged (<Ext href={gh("huggingface/Repo2RLEnv/pull/355")}>#355</Ext>). For prospect, which turns a
                  repo’s fix history into tasks, I added a check that undoes each part of a fix and reruns the graded
                  tests (<Ext href={gh("ARMeeru/prospect/pull/102")}>#102</Ext>, in review).
                </p>
              </div>
              <div>
                <h3>Agent infrastructure</h3>
                <p>
                  At Vedantu I’m on the core team of <b className="k">Anton</b>, our AI engineering assistant, and built
                  its incident-investigation side: an orchestrator fed by alert webhooks, a knowledge graph with RAG over
                  service dependencies and Kafka topics, and MCP tools for CloudWatch and Grafana. In open source I’ve
                  had pull requests merged in the agent frameworks <a href="#oss-embabel-agent">Embabel</a> and{" "}
                  <a href="#oss-langgraph4j">LangGraph4j</a> and in the <a href="#oss-a2a-java">A2A Java SDK</a>.
                </p>
              </div>
              <div>
                <h3>Backend and mobile</h3>
                <p>
                  I’m the only developer of <b className="k">VTeacher</b>, the app used by all teachers across Vedantu,
                  and of VMentor. I ran MVSAT, Vedantu’s yearly scholarship test, single-handedly, moved 9 services to
                  GCP, and cut API latency by 40% by reworking MongoDB queries and indexes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="findings">
          <div className="in">
            <div className="head">
              <h2>Findings</h2>
              <p>What taskvet and I found in public benchmarks. Every finding went to the maintainers with a way to reproduce it.</p>
            </div>
            <Findings items={findings} />
            <div className="quotes">
              {quotes.map((q) => (
                <figure key={q.who}>
                  <blockquote>“{q.text}”</blockquote>
                  <figcaption>
                    {q.who}, <Ext href={q.href}>{q.where}</Ext>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="open-source">
          <div className="in">
            <div className="head">
              <h2>Open source</h2>
              <p>
                {mergedTotal} merged pull requests in projects maintained by other people.{" "}
                <Ext href={allMergedHref}>See them all on GitHub</Ext>.
              </p>
            </div>
            <ul className="oss">
              {merged.map((c) => (
                <li key={c.id} id={`oss-${c.id}`}>
                  <Ext href={mergedHref(c.repo)}>
                    <span className="num">{c.count}</span>
                    <span className="what">
                      <b>{c.name}</b>
                      <small>
                        {c.lang}
                        {c.note ? ` · ${c.note}` : ""}
                      </small>
                    </span>
                  </Ext>
                </li>
              ))}
            </ul>
            <h3 className="sub">In review</h3>
            <ul className="review">
              {inReview.map((r) => (
                <li key={r.href}>
                  <Ext href={r.href}>
                    <b>{r.name}</b>
                    <span>{r.what}</span>
                  </Ext>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band" id="experience">
          <div className="in">
            <div className="head">
              <h2>Experience</h2>
            </div>
            <div className="rows">
              <div>
                <div>
                  <h3>
                    <Ext href="https://www.vedantu.com">Vedantu</Ext>
                  </h3>
                  <div className="when">Bengaluru · Nov 2022 – present</div>
                  <div className="fig">
                    4 years
                    <small>from intern to Software Engineer 2</small>
                  </div>
                </div>
                <div>
                  <div className="piv">
                    <h4>
                      Software Engineer 2<span>May 2025 – present</span>
                    </h4>
                    <p className="tech">React Native, TypeScript, Next.js, Node.js, Express, GitLab CI, ArgoCD, Kafka, RAG, MCP</p>
                    <ul>
                      <li>
                        Built <b className="k">VTeacher</b>, the mobile app used by all teachers across Vedantu, as its
                        only developer: React Native/TypeScript with Google sign-in, released on the App Store and for
                        Android.
                      </li>
                      <li>
                        Built <b className="k">VMentor</b>, a teacher-quality tool inside VTeacher (class audits, ratings,
                        attendance), as its only developer: Next.js and Node.js/Express, Vedantu sign-in, CI/CD with
                        GitLab and ArgoCD.
                      </li>
                      <li>
                        Core team member on <b className="k">Anton</b>, Vedantu’s AI engineering assistant (a Slack and
                        Google Chat bot, service docs kept current from code pushes, code review and alert
                        investigation). Built its incident-investigation side: a rule-driven investigation orchestrator
                        fed by alert webhooks, a knowledge graph with RAG over service dependencies and Kafka topics that
                        each investigation reads and writes, and MCP tools for CloudWatch queue health and Grafana alerts.
                      </li>
                    </ul>
                  </div>
                  <div className="piv">
                    <h4>
                      Software Engineer 1<span>Apr 2024 – Apr 2025</span>
                    </h4>
                    <p className="tech">MongoDB, GCP, CI/CD</p>
                    <ul>
                      <li>
                        Handled <b className="k">MVSAT</b> (Mega Vedantu Scholarship Admission Test), Vedantu’s yearly
                        scholarship test, single-handedly: conducting the tests, QR-code admit cards, attendance and
                        answer evaluation, both online and offline.
                      </li>
                      <li>Moved 9 services to GCP, including configuration, CI/CD and monitoring.</li>
                      <li>
                        Cut API latency by <b className="k">40%</b> by reworking MongoDB queries and indexes.
                      </li>
                    </ul>
                  </div>
                  <div className="piv">
                    <h4>
                      Associate Software Engineer<span>Aug 2023 – Mar 2024</span>
                    </h4>
                    <p className="tech">Java, Spring Boot, Kafka, Elasticsearch, Kubernetes</p>
                    <ul>
                      <li>
                        Built a Google Calendar integration with Java, Spring Boot and Kafka that cut manual scheduling by{" "}
                        <b className="k">80%</b>, with a job that finds and repairs mismatches.
                      </li>
                      <li>
                        Cut Elasticsearch search latency by 35% and built a Kubernetes PDF-to-image service that made
                        delivery 60% faster.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="projects">
          <div className="in">
            <div className="head">
              <h2>Projects</h2>
            </div>
            <div className="rows">
              <div>
                <div>
                  <h3>
                    <Ext href={profile.taskvet}>taskvet</Ext>
                  </h3>
                  <div className="when">Open source · Dec 2026 – present</div>
                  <div className="fig">
                    16 releases
                    <small>on PyPI, with a CLI and a GitHub Action</small>
                  </div>
                </div>
                <div>
                  <Ext className="demo" href={profile.taskvet}>
                    View on GitHub
                  </Ext>
                  <p className="tech">Python, Docker, GitHub Actions</p>
                  <ul>
                    <li>
                      Checks whether a benchmark’s tests can tell a right answer from a wrong one: it plants small bugs in
                      the reference solution, leaves out parts of it, and reruns the tests in Docker. For each gap it
                      proves, it writes the missing test.
                    </li>
                    <li>
                      Findings in <b className="k">13 public benchmarks</b>, several fixed by their maintainers.
                      swe-task-bench runs it on every pull request that changes a task.
                    </li>
                    <li>Uses no AI model, so the same task gives the same report every time.</li>
                  </ul>
                </div>
              </div>
              <div>
                <div>
                  <h3>
                    <Ext href={gh("suvvvv/recourse")}>Recourse</Ext>
                  </h3>
                  <div className="when">Hackathon · 2026</div>
                  <div className="fig">
                    Top 100
                    <small>Google Cloud hackathon</small>
                  </div>
                </div>
                <div>
                  <Ext className="demo" href={gh("suvvvv/recourse")}>
                    View on GitHub
                  </Ext>
                  <p className="tech">Google ADK, Gemini, BigQuery</p>
                  <ul>
                    <li>
                      Helps people decide whether a complaint against a bank is worth filing, using nearly 500,000 public
                      US complaints in BigQuery and a four-step agent pipeline.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="more">
          <div className="in two">
            <div>
              <div className="head">
                <h2>Writing</h2>
              </div>
              {writing.map((w) => (
                <Ext key={w.href} className="doc" href={w.href}>
                  <span className="ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22">
                      <path d="M6 2h9l5 5v15H6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M9 12h8M9 16h8M9 8h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span>
                    <h3>{w.title}</h3>
                    <span>{w.sub}</span>
                  </span>
                </Ext>
              ))}
            </div>
            <div>
              <div className="head">
                <h2>Toolkit</h2>
              </div>
              {toolkit.map((t) => (
                <div key={t.group}>
                  <h3>{t.group}</h3>
                  <ul className="tags">
                    {t.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <h3>Education</h3>
              <p className="edu">B.Tech in Computer Science, RGUKT Nuzvid, 2019–2023. CGPA 9.2.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="band">
        <div className="in">
          <div>
            <h2>Let’s talk.</h2>
            <p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>
          <p>
            <Ext href={profile.github}>GitHub</Ext> · <Ext href={profile.linkedin}>LinkedIn</Ext> ·{" "}
            <Ext href={profile.taskvet}>taskvet</Ext> · <a href={profile.resume}>Resume</a>
          </p>
        </div>
      </footer>
    </>
  );
}
