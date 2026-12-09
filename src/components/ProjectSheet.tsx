"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { featuredProjects, type Project } from "@/content/site";
import { useDialog } from "@/lib/hooks";
import { EASE_OUT } from "@/components/ui/motion";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { GithubIcon } from "@/components/ui/BrandIcons";

const INSIGHT_LABELS: { key: "architecture" | "security" | "impact"; label: string }[] = [
  { key: "architecture", label: "Architecture" },
  { key: "security", label: "Security" },
  { key: "impact", label: "Outcome" },
];

/** Shared-element id: the card's screenshot morphs into the sheet's. */
export const mediaLayoutId = (slug: string) => `project-media-${slug}`;

/** `sizes` used by the cards. The sheet reuses it so the cached rendition shows instantly. */
export const cardImageSizes = (featured: boolean) => (featured ? "(min-width: 1024px) 1040px, 130vw" : "(min-width: 768px) 820px, 130vw");

export default function ProjectSheet({
  slug,
  onClose,
  onNavigate,
}: {
  slug: string | null;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}) {
  const project = featuredProjects.find((p) => p.slug === slug) ?? null;
  return <AnimatePresence>{project && <Sheet key="sheet" project={project} onClose={onClose} onNavigate={onNavigate} />}</AnimatePresence>;
}

function Sheet({ project: p, onClose, onNavigate }: { project: Project; onClose: () => void; onNavigate: (slug: string) => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  useDialog(panelRef, true, onClose);

  const index = featuredProjects.findIndex((x) => x.slug === p.slug);
  const prev = featuredProjects[(index - 1 + featuredProjects.length) % featuredProjects.length];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  // New project: start at the top and keep the URL shareable.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    history.replaceState(null, "", `#work/${p.slug}`);
  }, [p.slug]);

  useEffect(() => () => history.replaceState(null, "", `${location.pathname}${location.search}`), []);

  // Left / right arrows move between projects.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") onNavigate(next.slug);
      if (e.key === "ArrowLeft") onNavigate(prev.slug);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next.slug, prev.slug, onNavigate]);

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-end sm:items-center justify-center sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="absolute inset-0 bg-[var(--backdrop)] backdrop-blur-xl"
        aria-hidden="true"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="relative w-full max-w-5xl max-h-[94dvh] sm:max-h-[90dvh] rounded-t-3xl sm:rounded-3xl glass-strong elev-5 overflow-hidden flex flex-col"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid place-items-center w-10 h-10 rounded-full glass text-[var(--color-ink)] hover:rotate-90 transition-transform duration-300 cursor-pointer"
          aria-label="Close case study"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div ref={scrollRef} className="overflow-y-auto overscroll-contain [scrollbar-width:thin]">
          <div className="p-4 sm:p-6 pb-0 sm:pb-0 group">
            <motion.div layoutId={mediaLayoutId(p.slug)} transition={{ duration: 0.55, ease: EASE_OUT }}>
              <BrowserFrame url={p.liveUrl}>
                <div className="relative aspect-[227/100] bg-[var(--color-paper-3)]">
                  {p.image && (
                    <motion.div
                      key={p.slug}
                      className="absolute inset-0"
                      style={{ transformOrigin: p.crop?.origin ?? "50% 0%" }}
                      initial={reduce ? false : { scale: p.crop?.zoom ?? 1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
                    >
                      {/* Instant: same rendition the card already loaded. */}
                      <Image
                        src={p.image}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes={cardImageSizes(p.slug === featuredProjects[0].slug)}
                        className="object-cover object-top"
                      />
                      {/* Sharp: larger rendition fades in over it once decoded. */}
                      <Image
                        key={p.slug}
                        src={p.image}
                        alt={p.imageAlt ?? `${p.name} interface`}
                        fill
                        sizes="(min-width: 1024px) 1000px, 100vw"
                        className="object-cover object-top opacity-0 transition-opacity duration-500"
                        onLoad={(e) => (e.currentTarget.style.opacity = "1")}
                      />
                    </motion.div>
                  )}
                </div>
              </BrowserFrame>
            </motion.div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.12, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 p-6 sm:p-10"
            >
              <div className="lg:col-span-8">
                <p className="eyebrow mb-3">{p.kind}</p>
                <h2 id="sheet-title" className="text-3xl sm:text-5xl font-light tracking-tight text-[var(--color-ink)] mb-5 max-w-none">
                  {p.name}
                </h2>
                <p className="text-base sm:text-lg text-[var(--color-ink-2)] leading-relaxed max-w-[62ch]">{p.description}</p>

                {p.insights && (
                  <dl className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--color-rule)] pt-8">
                    {INSIGHT_LABELS.map(({ key, label }) => (
                      <div key={key}>
                        <dt className="eyebrow mb-2">{label}</dt>
                        <dd className="text-sm text-[var(--color-ink-2)] leading-relaxed">{p.insights![key]}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <aside className="lg:col-span-4 flex flex-col gap-7">
                {p.metric && (
                  <div>
                    <p className="text-5xl font-light tracking-tight text-[var(--color-ink)] num">{p.metric.value}</p>
                    <p className="text-sm text-[var(--color-muted)] mt-1">{p.metric.label}</p>
                  </div>
                )}
                <div>
                  <p className="eyebrow mb-3">Stack</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-2.5">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-pill w-full">
                      Visit live site
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-pill-line w-full">
                    <GithubIcon className="w-4 h-4" />
                    Source code
                  </a>
                </div>
              </aside>
            </motion.div>
          </AnimatePresence>

          <nav aria-label="More projects" className="grid grid-cols-2 border-t border-[var(--color-rule)]">
            <button
              type="button"
              onClick={() => onNavigate(prev.slug)}
              className="group/nav flex items-center gap-3 p-5 sm:p-6 text-left hover:bg-[var(--color-paper-3)]/50 transition-colors cursor-pointer"
            >
              <ArrowLeft
                className="w-4 h-4 shrink-0 text-[var(--color-muted)] transition-transform group-hover/nav:-translate-x-1"
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="eyebrow block !text-xs">Previous</span>
                <span className="block truncate text-sm text-[var(--color-ink)]">{prev.name}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(next.slug)}
              className="group/nav flex items-center justify-end gap-3 p-5 sm:p-6 text-right border-l border-[var(--color-rule)] hover:bg-[var(--color-paper-3)]/50 transition-colors cursor-pointer"
            >
              <span className="min-w-0">
                <span className="eyebrow block !text-xs">Next</span>
                <span className="block truncate text-sm text-[var(--color-ink)]">{next.name}</span>
              </span>
              <ArrowRight
                className="w-4 h-4 shrink-0 text-[var(--color-muted)] transition-transform group-hover/nav:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </nav>
        </div>
      </motion.div>
    </div>
  );
}
