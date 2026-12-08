"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Cloud, Cpu, Globe, Shield } from "lucide-react";
import { archiveProjects, flagshipProjects, type Project, type TechnicalInsight } from "@/content/site";
import { cn } from "@/lib/utils";
import { EASE_OUT, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";

const SPEC_TABS: { key: keyof TechnicalInsight; label: string }[] = [
  { key: "architecture", label: "Architecture" },
  { key: "security", label: "Security" },
  { key: "impact", label: "Impact" },
];

const CATEGORY_ICON: Record<Project["category"], React.ComponentType<{ className?: string }>> = {
  AI: Cpu,
  Cloud: Cloud,
  Security: Shield,
  Web: Globe,
};

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-[var(--section-gap-s)] scroll-mt-20">
      <div className="container">
        <SectionHeading
          id="work"
          index="01"
          label="Selected work"
          title="Systems built for real stakes."
          lead="Regulatory AI, fraud detection, and payment reconciliation. Production-minded systems where accuracy and security are not optional."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {flagshipProjects.map((p, i) => (
            <Reveal key={p.id} index={i % 2} amount={0.1} className="h-full">
              <ProjectCard project={p} priority={i < 2} />
            </Reveal>
          ))}
        </div>

        <Archive />
      </div>
    </section>
  );
}

/**
 * Card modelled on a "screenshot on top, details below" layout.
 * The whole card is one link (stretched title link); secondary controls sit above it with z-index.
 */
function ProjectCard({ project: p, priority = false, compact = false }: { project: Project; priority?: boolean; compact?: boolean }) {
  const [specsOpen, setSpecsOpen] = useState(false);
  const [tab, setTab] = useState<keyof TechnicalInsight>("architecture");
  const uid = useId();
  const href = p.liveUrl ?? p.repo;
  const isLive = Boolean(p.liveUrl);

  return (
    <article className="group relative h-full flex flex-col rounded-[20px] border border-[var(--color-rule)] bg-[var(--color-paper-2)] overflow-hidden transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:border-[color-mix(in_oklab,var(--color-accent)_45%,var(--color-rule))] hover:shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9),0_0_0_1px_color-mix(in_oklab,var(--color-accent)_14%,transparent)] focus-within:border-[var(--color-accent)]">
      {/* Media */}
      <div className="p-2.5 pb-0">
        <div className={cn("relative overflow-hidden rounded-[14px] bg-[var(--color-paper-3)]", compact ? "aspect-[16/9]" : "aspect-[16/9] md:aspect-[9/4]")}>
          {p.image ? (
            <Image
              src={p.image}
              alt={p.imageAlt ?? `${p.name} interface`}
              fill
              priority={priority}
              sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <GeneratedCover project={p} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" aria-hidden="true" />

          {/* Arrow badge */}
          <span
            className="absolute top-3 right-3 grid place-items-center w-11 h-11 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-[0_8px_24px_-6px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-12"
            aria-hidden="true"
          >
            <ArrowUpRight className="w-5 h-5" />
          </span>

          {p.metric && (
            <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[var(--color-paper)]/80 backdrop-blur-md border border-[var(--color-rule-2)] text-[var(--color-accent)]">
              <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
              {p.metric}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className={cn("flex flex-col flex-1", compact ? "p-5" : "p-6 sm:p-7")}>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className={cn("font-light tracking-tight text-[var(--color-ink)] transition-colors duration-300 group-hover:text-[var(--color-accent)] max-w-none", compact ? "text-xl" : "text-2xl")}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none after:absolute after:inset-0 after:z-[1] after:content-['']"
            >
              {p.name}
              <span className="visually-hidden"> ({isLive ? "live site" : "repository"}, opens in a new tab)</span>
            </a>
          </h3>
          <span className="shrink-0 mt-1 text-[10.5px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full bg-[var(--color-paper-3)] border border-[var(--color-rule-2)] text-[var(--color-ink-2)]">
            {p.kind}
          </span>
        </div>

        <p className={cn("text-[var(--color-ink-2)] leading-relaxed mb-5", compact ? "text-sm line-clamp-2" : "text-sm sm:text-[15px]")}>{p.description}</p>

        <ul className="flex flex-wrap gap-1.5 mb-5" aria-label="Technologies">
          {p.tags.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        {/* Optional technical specs */}
        {p.insights && !compact && (
          <div className="relative z-[2] mb-5">
            <button
              type="button"
              onClick={() => setSpecsOpen((v) => !v)}
              aria-expanded={specsOpen}
              aria-controls={`${uid}-specs`}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            >
              Technical specs
              <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-300", specsOpen && "rotate-180")} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {specsOpen && (
                <motion.div
                  id={`${uid}-specs`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-paper)]/60">
                    <div role="tablist" aria-label={`${p.name} technical specs`} className="flex border-b border-[var(--color-rule)] p-1 gap-1">
                      <LayoutGroup id={uid}>
                        {SPEC_TABS.map((t) => {
                          const selected = tab === t.key;
                          return (
                            <button
                              key={t.key}
                              role="tab"
                              id={`${uid}-tab-${t.key}`}
                              aria-selected={selected}
                              aria-controls={`${uid}-panel`}
                              tabIndex={selected ? 0 : -1}
                              onClick={() => setTab(t.key)}
                              onKeyDown={(e) => {
                                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                                const idx = SPEC_TABS.findIndex((s) => s.key === tab);
                                const next = SPEC_TABS[(idx + (e.key === "ArrowRight" ? 1 : -1) + SPEC_TABS.length) % SPEC_TABS.length];
                                setTab(next.key);
                                document.getElementById(`${uid}-tab-${next.key}`)?.focus();
                              }}
                              className={cn(
                                "relative flex-1 py-2 text-xs rounded-[8px] transition-colors cursor-pointer",
                                selected ? "text-[var(--color-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink-2)]"
                              )}
                            >
                              {selected && (
                                <motion.span
                                  layoutId="spec-pill"
                                  className="absolute inset-0 rounded-[8px] bg-[var(--color-paper-3)] border border-[var(--color-rule-2)]"
                                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                  aria-hidden="true"
                                />
                              )}
                              <span className="relative">{t.label}</span>
                            </button>
                          );
                        })}
                      </LayoutGroup>
                    </div>
                    <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="p-4 min-h-[88px]">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={tab}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT }}
                          className="text-[13px] text-[var(--color-ink-2)] leading-relaxed"
                        >
                          {p.insights?.[tab]}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Footer row */}
        <div className="mt-auto pt-4 border-t border-[var(--color-rule)] flex items-center justify-between gap-3 text-sm">
          <span className={cn("inline-flex items-center gap-2 font-medium", isLive ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]")}>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {isLive && <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-60 motion-safe:animate-ping" />}
              <span className={cn("relative inline-flex h-2 w-2 rounded-full", isLive ? "bg-[var(--color-accent)]" : "bg-[var(--color-muted)]")} />
            </span>
            {isLive ? "Live Platform" : "Open Source"}
          </span>

          <span className="inline-flex items-center gap-4">
            {isLive && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} source code on GitHub`}
                className="relative z-[2] text-[var(--color-muted)] hover:text-[var(--color-ink)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            <span className="inline-flex items-center gap-1.5 text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors duration-300" aria-hidden="true">
              View Project
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

/**
 * Brand-style cover used until a real screenshot is added. Deliberately abstract
 * (no fake UI), so it never misrepresents what the project looks like.
 */
function GeneratedCover({ project: p }: { project: Project }) {
  const Icon = CATEGORY_ICON[p.category];
  // Stable per-project hue shift so neighbouring cards differ.
  const shift = (parseInt(p.id, 10) * 37) % 60;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ ["--shift" as string]: `${shift}deg` }} aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div
        className="absolute left-1/2 top-1/2 w-80 h-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 transition-transform duration-[1200ms] ease-out group-hover:scale-125"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--color-accent) 40%, transparent), transparent 68%)", filter: "blur(40px) hue-rotate(var(--shift))" }}
      />
      {/* Orbit rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-[var(--color-rule-2)] opacity-70 transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-[var(--color-rule)] opacity-60 transition-transform duration-[1800ms] ease-out group-hover:scale-105" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-20 h-20 rounded-[22px] border border-[var(--color-rule-2)] bg-[var(--color-paper)]/70 backdrop-blur-md shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover:-translate-y-[54%] group-hover:rotate-[-4deg]">
        <Icon className="w-9 h-9 text-[var(--color-accent)]" />
      </div>
      <span className="absolute left-4 top-4 eyebrow !text-[10px]">
        {p.id} · {p.category}
      </span>
    </div>
  );
}

const FILTERS = ["All", "AI", "Web"] as const;

function Archive() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = archiveProjects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="mt-24">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-2">Archive</p>
          <h3 className="text-2xl sm:text-3xl font-light text-[var(--color-ink)] max-w-none">More things I&apos;ve built</h3>
        </div>
        <div role="group" aria-label="Filter archive" className="self-start sm:self-auto inline-flex p-1 rounded-full border border-[var(--color-rule)] bg-[var(--color-paper-2)]">
          <LayoutGroup id="archive-filter">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative px-4 py-1.5 text-xs rounded-full transition-colors cursor-pointer",
                  filter === f ? "text-[var(--color-accent-ink)]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="archive-pill"
                    className="absolute inset-0 rounded-full bg-[var(--color-accent)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </LayoutGroup>
        </div>
      </Reveal>

      <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            >
              <ProjectCard project={p} compact />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
