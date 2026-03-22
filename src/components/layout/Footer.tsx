import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site-content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950/60">
      <div className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-zinc-600/20 to-transparent" aria-hidden />
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-300">{site.name}</p>
          <p className="mt-1 text-sm text-zinc-500">
            © {year} · Built with Next.js — optimized for Vercel.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={site.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-100"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="h-4 w-4" aria-hidden />
            LinkedIn
          </a>
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-100"
            aria-label="GitHub profile"
          >
            <Github className="h-4 w-4" aria-hidden />
            GitHub
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-zinc-100"
            aria-label="Email"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
