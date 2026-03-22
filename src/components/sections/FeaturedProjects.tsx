"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Project } from "@/lib/site-content";
import { projects, sectionIds } from "@/lib/site-content";
import { ProjectModal } from "./ProjectModal";

/** Full class strings so Tailwind includes all gradient stops in the build. */
const accentBars = [
  "h-1 w-full bg-gradient-to-r from-violet-500/90 via-fuchsia-500/50 to-transparent",
  "h-1 w-full bg-gradient-to-r from-sky-500/90 via-blue-500/45 to-transparent",
  "h-1 w-full bg-gradient-to-r from-emerald-500/90 via-teal-500/45 to-transparent",
] as const;

const sectionPad = "px-4 py-24 sm:px-6 md:py-28 lg:px-8 lg:py-32";

export function FeaturedProjects() {
  const [active, setActive] = useState<Project | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const open = (p: Project) => {
    setOpeningId(p.id);
    window.setTimeout(() => {
      setActive(p);
      setOpeningId(null);
    }, 120);
  };

  return (
    <>
      <Section id={sectionIds.projects} className={sectionPad}>
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Case studies"
            title="Featured projects"
            description="Deep dives into systems shipped in production—open a card for scope, impact, and tech stack."
          />
          <div className="grid gap-6 md:grid-cols-3 md:gap-5">
            {projects.map((p, i) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800/85 bg-zinc-950/50 shadow-card backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-zinc-700/90 hover:shadow-[0_28px_60px_-28px_rgba(0,0,0,0.85)]"
              >
                <div className={accentBars[i % accentBars.length]} aria-hidden />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-2.5 text-violet-200/95 shadow-inner-soft transition group-hover:border-violet-500/35 group-hover:text-violet-100">
                      <Layers className="h-5 w-5" aria-hidden />
                    </div>
                    <span className="rounded-full border border-zinc-800/90 bg-zinc-900/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Prod
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-50 transition group-hover:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400 md:text-[15px] md:leading-7">
                    {p.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-zinc-800/80 pt-5 text-xs text-zinc-500">
                    {p.impact.slice(0, 2).map((x) => (
                      <li key={x} className="flex gap-2 leading-relaxed">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" aria-hidden />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-zinc-800/90 bg-zinc-950/70 px-2 py-0.5 font-mono text-[10px] text-zinc-400 transition group-hover:border-zinc-700/80"
                      >
                        {t}
                      </span>
                    ))}
                    {p.tech.length > 4 ? (
                      <span className="rounded-md border border-dashed border-zinc-800 px-2 py-0.5 font-mono text-[10px] text-zinc-600">
                        +{p.tech.length - 4}
                      </span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => open(p)}
                    disabled={openingId === p.id}
                    className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-zinc-700/90 bg-zinc-950/60 px-4 py-2.5 text-sm font-semibold text-zinc-100 shadow-inner-soft transition hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-zinc-900/80 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {openingId === p.id ? (
                      "Opening…"
                    ) : (
                      <>
                        View details
                        <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden />
                      </>
                    )}
                  </button>
                </div>
                <div className="pointer-events-none absolute -right-24 top-1/3 h-40 w-40 rounded-full bg-violet-600/10 blur-3xl transition opacity-0 group-hover:opacity-100" aria-hidden />
              </motion.article>
            ))}
          </div>
          <p className="mt-10 flex items-center gap-2 text-sm text-zinc-500">
            <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600" aria-hidden />
            Tip for hiring teams: ask about failure modes, rollout strategy, and how success was measured.
          </p>
        </div>
      </Section>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
