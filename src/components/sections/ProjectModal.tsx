"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/lib/site-content";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="presentation"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
            aria-label="Close project details"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 340 }}
            className="relative z-[101] max-h-[min(90vh,720px)] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-zinc-700/90 bg-zinc-950 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] sm:rounded-2xl"
          >
            <div className="h-1 w-full bg-gradient-to-r from-violet-500/90 via-fuchsia-500/40 to-emerald-500/50" aria-hidden />
            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <h2 id={titleId} className="text-balance text-xl font-semibold tracking-tight text-zinc-50">
                  {project.title}
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-zinc-700/90 bg-zinc-950/60 p-2 text-zinc-400 transition hover:border-zinc-600 hover:bg-zinc-900 hover:text-zinc-100"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">{project.description}</p>
              <div className="mt-7">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                  Impact
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.impact.map((line) => (
                    <li key={line} className="flex gap-2.5 text-sm leading-relaxed text-zinc-200">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400/90" aria-hidden />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                  Tech
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-zinc-800/90 bg-zinc-900/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
