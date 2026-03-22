"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { metrics, sectionIds } from "@/lib/site-content";

const sectionPad = "px-4 py-28 sm:px-6 md:py-32 lg:px-8 lg:py-36";

export function Metrics() {
  return (
    <Section id={sectionIds.impact} tone="impact" showDivider={false} className={sectionPad}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeader
            className="mb-0 md:mb-0"
            eyebrow="Outcomes"
            title="Impact at a glance"
            description="Quantified results—useful for recruiter screens and hiring-manager read-throughs."
          />
          <p className="max-w-md text-sm leading-relaxed text-zinc-500 lg:max-w-sm lg:shrink-0 lg:text-right">
            Numbers tie back to production systems—latency, delivery paths, and operational load.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.38, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/55 p-6 shadow-inner-soft transition duration-300 hover:border-violet-500/35 hover:shadow-[0_24px_48px_-32px_rgba(0,0,0,0.75)] md:p-7"
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl transition group-hover:bg-violet-500/25"
                aria-hidden
              />
              <Activity
                className="relative mb-4 h-5 w-5 text-violet-400/70 transition group-hover:text-violet-300"
                aria-hidden
              />
              <p className="relative font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                {m.label}
              </p>
              <p className="relative mt-4 bg-gradient-to-br from-white via-zinc-100 to-zinc-500 bg-clip-text text-4xl font-semibold tabular-nums tracking-tight text-transparent sm:text-[2.6rem]">
                {m.value}
              </p>
              <p className="relative mt-3 text-xs leading-relaxed text-zinc-500">{m.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
