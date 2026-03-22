"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionIds, skills } from "@/lib/site-content";

const categories = Object.entries(skills) as [keyof typeof skills, readonly string[]][];

const sectionPad = "px-4 py-24 sm:px-6 md:py-28 lg:px-8 lg:py-32";

export function Skills() {
  return (
    <Section id={sectionIds.skills} className={sectionPad}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Stack"
          title="Skills & tools"
          description="Grouped for quick scanning—languages, frameworks, data, infra, and cloud."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {categories.map(([label, items], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.38, delay: i * 0.04 }}
              className="rounded-2xl border border-zinc-800/80 bg-zinc-950/35 p-5 shadow-inner-soft backdrop-blur-sm transition hover:border-zinc-700/90 hover:bg-zinc-950/55 md:p-6"
            >
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                {label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-zinc-700/70 bg-zinc-950/70 px-2.5 py-1.5 text-sm text-zinc-200 transition hover:border-violet-500/30 hover:text-zinc-50"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
