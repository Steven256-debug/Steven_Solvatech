"use client";

import { useId, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { archiveProjects, flagshipProjects, type Project, type TechnicalInsight } from "@/content/site";
import { cn } from "@/lib/utils";
import { EASE_OUT, Reveal, Spotlight } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";

const SPEC_TABS: { key: keyof TechnicalInsight; label: string }[] = [
  { key: "architecture", label: "Architecture" },
  { key: "security", label: "Security" },
  { key: "impact", label: "Impact" },
];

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {flagshipProjects.map((p, i) => (
            <Reveal key={p.id} index={i % 2} amount={0.15}>
              <FlagshipCard project={p} />
            </Reveal>
          ))}
        </div>

        <Archive />
      </div>
    </section>
  );
}

function FlagshipCard({ project: p }: { project: Project }) {
  const [tab, setTab] = useState<keyof TechnicalInsight>("architecture");
  const uid = useId();

  return (
    <Spotlight as="article" className="ticks h-full flex flex-col p-6 sm:p-8 border border-[var(--color-rule)] group">
      <div className="flex items-start justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <span className="mono text-[11px] text-[var(--color-muted)]">{p.id}</span>
          <span className="h-px w-6 bg-[var(--color-rule-2)]" aria-hidden="true" />
          <span className="chip">{p.category}</span>
        </div>
        {p.metric && (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30 text-[var(--color-accent)]">
            <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            {p.metric}
          </span>
        )}
      </div>

      <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--color-ink)] mb-3">
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-start gap-2 hover:text-[var(--color-accent)] transition-colors duration-300"
        >
          {p.name}
          <ArrowUpRight
            className="w-5 h-5 mt-1.5 shrink-0 text-[var(--color-muted)] transition-all duration-300 group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
          <span className="visually-hidden"> (opens repository in a new tab)</span>
        </a>
      </h3>

      <p className="text-sm sm:text-[15px] text-[var(--color-ink-2)] leading-relaxed mb-6">{p.description}</p>

      <ul className="flex flex-wrap gap-1.5 mb-7" aria-label="Technologies">
        {p.tags.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>

      {p.insights && (
        <div className="mt-auto rounded-[12px] border border-[var(--color-rule)] bg-[var(--color-paper)]/60 overflow-hidden">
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
          <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="p-4 min-h-[92px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="text-[13px] text-[var(--color-ink-2)] leading-relaxed"
              >
                {p.insights[tab]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      )}
    </Spotlight>
  );
}

const FILTERS = ["All", "AI", "Web"] as const;

function Archive() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const items = archiveProjects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="mt-20">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow mb-2">Archive</p>
          <h3 className="text-2xl font-light text-[var(--color-ink)]">More things I&apos;ve built</h3>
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

      <motion.ul layout className="border-t border-[var(--color-rule)]">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="border-b border-[var(--color-rule)]"
            >
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid grid-cols-12 items-center gap-x-4 gap-y-1.5 py-5 sm:py-6 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-[10px] hover:bg-[var(--color-paper-2)] transition-colors duration-300"
              >
                <span className="col-span-2 sm:col-span-1 mono text-[11px] text-[var(--color-muted)]">{p.id}</span>
                <span className="col-span-10 sm:col-span-4 text-base sm:text-lg font-light text-[var(--color-ink)] group-hover:translate-x-1 transition-transform duration-300">
                  {p.name}
                </span>
                <span className="col-span-12 sm:col-span-5 col-start-3 sm:col-start-auto text-sm text-[var(--color-muted)] leading-relaxed">
                  {p.description}
                </span>
                <span className="hidden sm:flex col-span-2 justify-end items-center gap-3">
                  <GithubIcon className="w-4 h-4 text-[var(--color-muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--color-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                    aria-hidden="true"
                  />
                </span>
                <span className="visually-hidden"> (opens repository in a new tab)</span>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
