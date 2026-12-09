"use client";

import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { navLinks, site } from "@/content/site";
import { scrollToId } from "@/lib/utils";

export default function SiteFooter() {
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--color-rule)] pt-16 pb-8 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-6">
            <p className="text-lg font-medium text-[var(--color-ink)] mb-2">{site.name}</p>
            <p className="text-sm text-[var(--color-muted)] max-w-sm leading-relaxed">
              Full-stack, cloud and AI engineering from Accra, Ghana. Built with Next.js, TypeScript, and care.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow mb-4">Index</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(l.id, Boolean(reduce));
                    }}
                    className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)] transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)] transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={site.resume} target="_blank" rel="noopener noreferrer" className="text-[var(--color-ink-2)] hover:text-[var(--color-accent)] transition-colors">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center font-light tracking-[-0.06em] leading-[0.9] text-[clamp(3rem,14vw,13rem)] bg-gradient-to-b from-[var(--color-rule-2)] to-transparent bg-clip-text text-transparent mb-10"
        >
          Asante-Poku
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[var(--color-rule)] text-xs text-[var(--color-muted)]">
          <p>
            © {year} Solvatech. Designed and developed by {site.name}.
          </p>
          <p className="hidden sm:block">
            Press <kbd>Ctrl</kbd> <kbd>K</kbd> to navigate
          </p>
          <button
            type="button"
            onClick={() => scrollToId("top", Boolean(reduce))}
            className="group inline-flex items-center gap-2 hover:text-[var(--color-ink)] transition-colors cursor-pointer"
          >
            Back to top
            <span className="grid place-items-center w-8 h-8 rounded-full border border-[var(--color-rule-2)] group-hover:border-[var(--color-accent)] group-hover:-translate-y-0.5 transition-all">
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
