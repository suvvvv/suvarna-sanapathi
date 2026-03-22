"use client";

import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience, sectionIds } from "@/lib/site-content";

const sectionPad = "px-4 py-24 sm:px-6 md:py-28 lg:px-8 lg:py-32";

export function Experience() {
  return (
    <Section id={sectionIds.experience} tone="muted" className={sectionPad}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Experience"
          title="Where I have shipped"
          description="High-signal responsibilities and outcomes—aligned with what engineering hiring loops care about."
        />
        <div className="space-y-8">
          {experience.map((job, j) => (
            <motion.article
              key={job.company + job.role}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.42, delay: j * 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-zinc-800/85 bg-gradient-to-br from-zinc-950/80 via-zinc-950/60 to-zinc-950/95 p-6 shadow-card sm:p-8 md:p-9"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-violet-500/25 via-fuchsia-500/15 to-transparent" aria-hidden />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-zinc-100">
                    <Building2 className="h-5 w-5 text-violet-400" aria-hidden />
                    <h3 className="text-xl font-semibold tracking-tight">{job.company}</h3>
                  </div>
                  <p className="mt-2 text-[17px] font-medium leading-snug text-violet-200/95">
                    {job.role}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-zinc-500">
                    <span className="font-mono text-[13px] tabular-nums">{job.duration}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-zinc-600" aria-hidden />
                      {job.location}
                    </span>
                  </div>
                </div>
              </div>
              <ul className="mt-8 space-y-3.5 border-t border-zinc-800/80 pt-8">
                {job.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px] sm:leading-7"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.45)]"
                      aria-hidden
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
