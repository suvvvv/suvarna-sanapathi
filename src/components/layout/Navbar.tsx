"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, site } from "@/lib/site-content";

function scrollToSection(hash: string) {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const el = document.getElementById(id);
  if (!el) return;
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (typeof window !== "undefined" && window.history.replaceState) {
    window.history.replaceState(null, "", `#${id}`);
  }
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /** Mobile: programmatic scroll after closing the drawer — WebKit often drops same-frame `#` navigation when the menu unmounts. */
  const onMobileNav = useCallback((hash: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToSection(hash), 32);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-[background,box-shadow,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "border-b border-zinc-800/90 bg-zinc-950/85 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          : "border-b border-transparent bg-zinc-950/20 backdrop-blur-md"
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary"
      >
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-950/60 font-mono text-[11px] text-violet-300/95 shadow-inner-soft transition group-hover:border-violet-500/35 group-hover:text-violet-200">
            SS
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative rounded-lg px-3 py-2 text-[13px] font-medium text-zinc-400 transition hover:text-zinc-100"
              >
                {link.label}
                <span
                  className="absolute inset-x-3 -bottom-px h-px scale-x-0 bg-gradient-to-r from-transparent via-violet-400/80 to-transparent transition group-hover:scale-x-100"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-xl bg-gradient-to-b from-violet-500 to-violet-700 px-4 py-2 text-[13px] font-semibold text-white shadow-glow-sm ring-1 ring-inset ring-white/10 transition hover:from-violet-400 hover:to-violet-600 sm:inline-flex"
          >
            Hire / Contact
          </a>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-zinc-700/90 bg-zinc-950/50 p-2 text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-900/70 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="relative z-[101] border-t border-zinc-800/90 bg-zinc-950/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex max-h-[min(70vh,calc(100vh-4rem))] flex-col gap-1 overflow-y-auto px-4 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block min-h-[48px] rounded-xl px-3 py-3 text-base text-zinc-200 transition hover:bg-zinc-900/90"
                    onClick={(e) => {
                      e.preventDefault();
                      onMobileNav(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="mt-1 block min-h-[48px] rounded-xl bg-gradient-to-b from-violet-500 to-violet-700 px-3 py-3 text-center text-base font-semibold text-white shadow-glow-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    onMobileNav("#contact");
                  }}
                >
                  Hire / Contact
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
