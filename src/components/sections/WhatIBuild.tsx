"use client";

import { motion } from "framer-motion";
import { Gauge, Server, Workflow } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionIds, whatIBuild } from "@/lib/site-content";

const icons = {
  server: Server,
  workflow: Workflow,
  gauge: Gauge,
} as const;

const sectionPad = "px-4 py-24 sm:px-6 md:py-28 lg:px-8 lg:py-32";

export function WhatIBuild() {
  return (
    <Section id={sectionIds.whatIBuild} tone="muted" className={sectionPad}>
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Focus areas"
          title="What I Build"
          description="Core problem spaces I own end-to-end—from design tradeoffs to production metrics."
        />
        <div className="grid gap-6 md:grid-cols-3 md:gap-5">
          {whatIBuild.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-gradient-to-b from-zinc-900/70 to-zinc-950/95 p-6 shadow-card transition duration-300 hover:border-violet-500/35 hover:shadow-[0_20px_50px_-28px_rgba(0,0,0,0.75)] md:p-7"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent opacity-70 transition group-hover:via-violet-300/60"
                  aria-hidden
                />
                <div className="mb-5 inline-flex rounded-xl border border-violet-500/25 bg-violet-500/[0.09] p-3 text-violet-200 shadow-inner-soft transition group-hover:border-violet-400/40 group-hover:bg-violet-500/[0.14]">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-50">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-[15px] md:leading-7">
                  {item.description}
                </p>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60"
                  aria-hidden
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
