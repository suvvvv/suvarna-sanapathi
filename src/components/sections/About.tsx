"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionIds, site } from "@/lib/site-content";

const sectionPad = "px-4 py-24 sm:px-6 md:py-28 lg:px-8 lg:py-32";

export function About() {
  return (
    <Section id={sectionIds.about} className={sectionPad}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            eyebrow="Profile"
            title="About"
            description="A concise summary for recruiters and hiring managers—focused on systems, scale, and outcomes."
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,300px)] lg:items-start">
            <div className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-6 shadow-card backdrop-blur-md sm:p-8 md:p-9">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent opacity-80" />
              <p className="text-pretty text-base leading-[1.75] text-zinc-300 sm:text-[17px]">
                {site.about}
              </p>
            </div>
            <aside className="rounded-2xl border border-dashed border-zinc-700/70 bg-zinc-950/30 p-6 transition hover:border-zinc-600/80 hover:bg-zinc-950/45 md:p-7">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                Recruiter note
              </p>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-400">
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/90" aria-hidden />
                  Strong backend + platform fundamentals
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/90" aria-hidden />
                  Production microservices & data systems
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/90" aria-hidden />
                  Measurable latency & efficiency improvements
                </li>
              </ul>
            </aside>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
