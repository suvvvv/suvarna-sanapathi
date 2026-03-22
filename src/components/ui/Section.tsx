import type { ReactNode } from "react";

export type SectionTone = "default" | "muted" | "impact";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  /** Visual separation from previous section */
  showDivider?: boolean;
  /** Background treatment */
  tone?: SectionTone;
};

const toneClass: Record<SectionTone, string> = {
  default: "",
  muted: "bg-zinc-950/40",
  impact:
    "overflow-hidden border-y border-zinc-800/70 bg-zinc-950/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]",
};

export function Section({
  id,
  children,
  className = "",
  ariaLabel,
  showDivider = true,
  tone = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`scroll-mt-24 relative ${toneClass[tone]} ${className}`}
    >
      {showDivider && tone !== "impact" && (
        <div
          className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-zinc-500/20 to-transparent"
          aria-hidden
        />
      )}
      {tone === "impact" && (
        <>
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(139,92,246,0.14),transparent_55%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fine opacity-[0.85]" aria-hidden />
        </>
      )}
      {children}
    </section>
  );
}
