"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  FolderKanban,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { resumeFileName, sectionIds, site } from "@/lib/site-content";

const resumeHref = `/${resumeFileName}`;

const heroSignals = [
  { label: "Learners impacted", value: "50k+" },
  { label: "API improvement", value: "40%+" },
  { label: "Doc delivery", value: "60%" },
  { label: "Current", value: "Vedantu" },
] as const;

export function Hero() {
  const [resumeLoading, setResumeLoading] = useState(false);

  const handleResumeClick = () => {
    setResumeLoading(true);
    window.setTimeout(() => setResumeLoading(false), 900);
  };

  const nameParts = useMemo(() => {
    const p = site.name.trim().split(/\s+/);
    return { first: p[0] ?? site.name, rest: p.slice(1).join(" ") };
  }, []);

  return (
    <section
      id={sectionIds.hero}
      className="relative overflow-hidden px-4 pb-28 pt-28 sm:px-6 sm:pb-36 sm:pt-32 lg:px-8 lg:pb-40 lg:pt-36"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-20 mesh-bg" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45] [background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black,transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 -z-10 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:items-center lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-700/70 bg-zinc-950/55 px-3 py-1.5 font-mono text-[11px] text-zinc-400 shadow-inner-soft backdrop-blur-md sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-violet-400/90" aria-hidden />
            <span className="text-zinc-300">Open to backend & full-stack roles</span>
            <span className="hidden h-3 w-px bg-zinc-700 sm:inline" aria-hidden />
            <span className="hidden text-zinc-500 sm:inline">{site.location}</span>
          </p>

          <h1 className="text-balance text-display font-semibold tracking-tight">
            <span className="text-gradient">{nameParts.first}</span>
            {nameParts.rest ? (
              <span className="text-gradient-accent"> {nameParts.rest}</span>
            ) : null}
          </h1>

          <p className="mt-6 max-w-xl text-base font-medium leading-snug text-zinc-300 sm:text-lg sm:leading-relaxed">
            {site.role}
          </p>

          <p className="mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-zinc-400 sm:text-base sm:leading-7">
            {site.heroIntro}
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-500">
            Built for teams that care about reliability, latency, and measurable product impact—systems
            you can interview me on, not buzzwords.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {heroSignals.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-zinc-800/80 bg-zinc-950/45 px-3 py-3 shadow-inner-soft backdrop-blur-sm sm:px-4 sm:py-3.5"
              >
                <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 sm:text-[11px]">
                  {s.label}
                </dt>
                <dd className="mt-1.5 text-lg font-semibold tabular-nums tracking-tight text-zinc-100 sm:text-xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch">
            <a
              href={`#${sectionIds.projects}`}
              className="hover-lift inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-violet-500 to-violet-700 px-6 py-3 text-sm font-semibold text-white shadow-glow-sm ring-1 ring-inset ring-white/15 transition hover:from-violet-400 hover:to-violet-600"
            >
              <FolderKanban className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
              View Projects
            </a>
            <a
              href={resumeHref}
              download={resumeFileName}
              onClick={handleResumeClick}
              aria-busy={resumeLoading}
              className="hover-lift inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-zinc-600/90 bg-zinc-950/50 px-6 py-3 text-sm font-semibold text-zinc-100 shadow-inner-soft backdrop-blur transition hover:border-violet-500/45 hover:bg-zinc-900/70"
            >
              <Download
                className={`h-4 w-4 shrink-0 ${resumeLoading ? "animate-pulse" : "opacity-90"}`}
                aria-hidden
              />
              {resumeLoading ? "Preparing…" : "Download Resume"}
            </a>
            <a
              href={`#${sectionIds.contact}`}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-900/40 hover:text-white"
            >
              <MessageCircle className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
          aria-label="Engineering focus"
        >
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/25 via-zinc-700/40 to-emerald-500/15 opacity-80 blur-sm" aria-hidden />
          <div className="relative overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-950/70 p-6 shadow-card backdrop-blur-xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
              How I work
            </p>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400">
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden />
                Own backend contracts end-to-end: APIs, data models, caching, and rollout safety.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden />
                Prefer boring, observable systems—metrics, tracing, and clear failure modes.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden />
                Partner with product on tradeoffs; ship iteratively without sacrificing correctness.
              </li>
            </ul>
            <div className="mt-6 rounded-xl border border-dashed border-zinc-700/80 bg-zinc-900/40 px-4 py-3 font-mono text-[11px] leading-relaxed text-zinc-500">
              <span className="text-zinc-400">Stack signal:</span> Java · Spring · Kafka · K8s ·
              MongoDB · Redis · Elasticsearch
            </div>
          </div>
        </motion.aside>
      </div>

      <motion.a
        href={`#${sectionIds.about}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.45 }}
        className="mx-auto mt-16 flex max-w-6xl items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-300 lg:mt-20"
        aria-label="Scroll to About section"
      >
        <ArrowDown className="h-4 w-4" aria-hidden />
        Continue to profile
      </motion.a>
    </section>
  );
}
