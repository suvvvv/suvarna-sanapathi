"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { sectionIds, site } from "@/lib/site-content";

const sectionPad = "px-4 py-24 sm:px-6 md:py-28 lg:px-8 lg:py-32";

export function Contact() {
  return (
    <Section id={sectionIds.contact} tone="muted" className={sectionPad}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <SectionHeader
            eyebrow="Contact"
            title="Let us connect"
            description="Reach out for roles, referrals, or a technical conversation. Response time is typically within a few business days."
          />
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800/85 bg-zinc-950/45 p-6 shadow-card backdrop-blur-md sm:p-8">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-500/25 to-transparent" />
              <ul className="space-y-6 text-sm">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" aria-hidden />
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-wide text-zinc-500">
                      Location
                    </p>
                    <p className="mt-1.5 text-[15px] text-zinc-300">{site.location}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" aria-hidden />
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-wide text-zinc-500">
                      Phone
                    </p>
                    <a
                      href={`tel:${site.phoneTel}`}
                      className="mt-1.5 block text-[15px] text-zinc-300 transition hover:text-white"
                    >
                      {site.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" aria-hidden />
                  <div>
                    <p className="text-[13px] font-semibold uppercase tracking-wide text-zinc-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1.5 block break-all text-[15px] text-zinc-300 transition hover:text-white"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/85 bg-gradient-to-br from-violet-950/35 via-zinc-950/90 to-zinc-950/95 p-6 shadow-inner-soft sm:p-8">
              <div className="pointer-events-none absolute -right-20 top-0 h-48 w-48 rounded-full bg-violet-600/15 blur-3xl" aria-hidden />
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                  Profiles
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={site.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-3 rounded-xl border border-zinc-700/80 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-zinc-900/70"
                  >
                    <Linkedin className="h-5 w-5 shrink-0 text-[#0A66C2]" aria-hidden />
                    <span className="break-all">linkedin.com/in/suvarna-sanapathi-a08097190</span>
                  </a>
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-3 rounded-xl border border-zinc-700/80 bg-zinc-950/50 px-4 py-3 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-violet-500/40 hover:bg-zinc-900/70"
                  >
                    <Github className="h-5 w-5 shrink-0 text-zinc-300" aria-hidden />
                    github.com/suvvvv
                  </a>
                </div>
              </div>
              <p className="mt-10 text-xs leading-relaxed text-zinc-500">
                Prefer email for initial outreach—include role, stack, and seniority so we can make the
                conversation efficient.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
