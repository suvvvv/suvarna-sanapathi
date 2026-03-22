import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  className?: string;
};

export function SectionHeader({ eyebrow, title, description, className = "" }: Props) {
  return (
    <div className={`mb-12 max-w-3xl md:mb-14 ${className}`}>
      {eyebrow && (
        <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-violet-400/95">
          {eyebrow}
        </p>
      )}
      <h2 className="text-balance text-title font-semibold tracking-tight text-zinc-50">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-500 md:text-[17px] md:leading-7">
          {description}
        </p>
      )}
    </div>
  );
}
